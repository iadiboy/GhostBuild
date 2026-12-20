import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {ElementContent} from "UIKit.lspkg/Scripts/Components/Content/ElementContent"

@component
export class GhostBuildController extends BaseScriptComponent {
  @input guide: SceneObject
  @input leftFoot: SceneObject
  @input rightFoot: SceneObject
  @input leftSupport: SceneObject
  @input rightSupport: SceneObject
  @input body: SceneObject
  @input head: SceneObject
  @input instruction: Text3D

  private pieces: SceneObject[] = []
  private basePositions: vec3[] = []
  private baseRotations: quat[] = []
  private placementStartRotations: quat[] = []
  private buttons: Button[] = []
  private railObjects: SceneObject[] = []
  private numberBadges: SceneObject[] = []
  private badgeContents: ElementContent[] = []
  private lensCamera: SceneObject | null = null
  private mode: string = "Preview stand-in"
  private placement: boolean = false
  private modeChosen: boolean = false
  private restartPending: boolean = false
  private realUndoNotice: boolean = false
  private step: number = 0
  private anchorPosition: vec3 = vec3.zero()
  private placementStartPositions: vec3[] = []
  private placementStartAnchor: vec3 = vec3.zero()
  private pressLocked: boolean = false
  private statusContent: ElementContent | null = null
  private statusObject: SceneObject | null = null

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => this.startBuild())
  }

  private startBuild(): void {
    this.pieces = [this.leftFoot, this.rightFoot, this.leftSupport, this.rightSupport, this.body, this.head]
    this.basePositions = this.pieces.map(p => p.getTransform().getWorldPosition())
    this.baseRotations = this.pieces.map(p => p.getTransform().getWorldRotation())
    this.anchorPosition = this.guide.getTransform().getWorldPosition()
    this.placementStartAnchor=this.anchorPosition
    this.placementStartPositions=this.basePositions.slice()
    this.placementStartRotations=this.baseRotations.slice()
    this.lensCamera=this.findCamera(global.scene.getRootObjectsCount() > 0 ? global.scene.getRootObject(0) : null)
    for(let i=0;i<global.scene.getRootObjectsCount() && !this.lensCamera;i++) {
      this.lensCamera=this.findCamera(global.scene.getRootObject(i))
    }
    this.buildRail()
    this.buildNumberBadges()
    this.refresh()
    console.log("GhostBuild controller ready: Preview stand-in, placement mode, six piece preset")
  }

  private buildRail(): void {
    const rows: Array<{label:string; action:()=>void}> = [
      {label:"PREVIEW STAND-IN", action:()=>{if(!this.modeChosen){this.mode="Preview stand-in";this.refresh()}}},
      {label:"REAL BUILD", action:()=>{if(!this.modeChosen){this.mode="Real-build";this.refresh()}}},
      {label:"CONFIRM PLACEMENT", action:()=>this.confirmPlacement()},
      {label:"CANCEL PLACEMENT", action:()=>this.cancelPlacement()},
      {label:"X LEFT", action:()=>this.nudge(-2,0,0)},
      {label:"X RIGHT", action:()=>this.nudge(2,0,0)},
      {label:"HEIGHT UP", action:()=>this.nudge(0,2,0)},
      {label:"HEIGHT DOWN", action:()=>this.nudge(0,-2,0)},
      {label:"DEPTH NEAR", action:()=>this.nudge(0,0,2)},
      {label:"DEPTH FAR", action:()=>this.nudge(0,0,-2)},
      {label:"FRONT ARROW 90 DEG", action:()=>this.rotateGuide()},
      {label:"MARK PLACED", action:()=>this.markPlaced()},
      {label:"BACK", action:()=>this.back()},
      {label:"RECENTER", action:()=>this.recenter()},
      {label:"RESTART", action:()=>{this.restartPending=true; this.refresh()}},
      {label:"CANCEL RESTART", action:()=>{this.restartPending=false; this.refresh()}},
      {label:"CONFIRM RESTART", action:()=>this.restart()},
      {label:"CONTINUE", action:()=>{this.modeChosen=true;this.enterPlacement()}}
    ]
    for (let i=0;i<rows.length;i++) {
      const object=global.scene.createSceneObject("GhostBuild UI · "+rows[i].label)
      const t=object.getTransform()
      t.setWorldPosition(this.anchorPosition.add(new vec3(12, 16-i*2.7, 1)))
      t.setWorldScale(new vec3(1,1,1))
      const button=object.createComponent(Button.getTypeName()) as Button
      button.setVariant({theme:"System 3.0",shape:"Rectangle",style:"Prism"})
      button.size=new vec3(10,2.35,0.8)
      const action=rows[i].action
      button.onTriggerUp.add(()=>{
        if (this.pressLocked) return
        this.pressLocked=true
        console.log("GhostBuild action: "+rows[i].label+" chosen="+this.modeChosen+" placement="+this.placement+" step="+this.step)
        action()
        const ev=this.createEvent("DelayedCallbackEvent") as DelayedCallbackEvent
        ev.bind(()=>{this.pressLocked=false})
        // SIK can deliver a second trigger-up near the end of a long pinch.
        // Keep the one-action gate closed long enough to cover the full gesture.
        ev.reset(2.5)
      })
      button.initialize()
      const content=object.createComponent(ElementContent.getTypeName()) as ElementContent
      content.text=rows[i].label
      content.useTextColorOverride=true
      content.textColorOverride=new vec4(1,1,1,1)
      content.textSize=50
      content.sizeOverride=new vec2(9.5,2.2)
      this.buttons.push(button)
      this.railObjects.push(object)
    }      const cardObject=global.scene.createSceneObject("GhostBuild UI · Step instruction")
      this.statusObject=cardObject
      const card=cardObject.createComponent(Button.getTypeName()) as Button
      card.setVariant({theme:"System 3.0",shape:"Rectangle",style:"Prism"})
      card.size=new vec3(17,7,0.8)
      card.initialize()
      const cardContent=cardObject.createComponent(ElementContent.getTypeName()) as ElementContent
      cardContent.useTextColorOverride=true
      cardContent.textColorOverride=new vec4(1,1,1,1)
      cardContent.textSize=34
      cardContent.sizeOverride=new vec2(16,6.5)
      this.statusContent=cardContent
  }

  private findCamera(object: SceneObject | null): SceneObject | null {
    if(!object)return null
    if(object.getComponent("Component.Camera"))return object
    for(let i=0;i<object.getChildrenCount();i++) {
      const found=this.findCamera(object.getChild(i))
      if(found)return found
    }
    return null
  }

  private buildNumberBadges(): void {
    for(let i=0;i<this.pieces.length;i++) {
      const badge=global.scene.createSceneObject("GhostBuild Number Badge "+(i+1))
      const button=badge.createComponent(Button.getTypeName()) as Button
      button.setVariant({theme:"System 3.0",shape:"Rectangle",style:"Prism"})
      button.size=new vec3(1.35,1.35,0.28)
      button.initialize()
      button.inputPaused=true
      const content=badge.createComponent(ElementContent.getTypeName()) as ElementContent
      content.text=String(i+1)
      content.useTextColorOverride=true
      content.textColorOverride=new vec4(1,1,1,1)
      content.textSize=52
      content.sizeOverride=new vec2(1.25,1.25)
      this.numberBadges.push(badge)
      this.badgeContents.push(content)
      for(let c=0;c<this.pieces[i].getChildrenCount();c++) {
        const child=this.pieces[i].getChild(c)
        if(child.getComponent("Component.Text3D"))child.enabled=false
      }
    }
  }

  private updateNumberBadges(): void {
    if(!this.lensCamera)return
    const cameraPosition=this.lensCamera.getTransform().getWorldPosition()
    for(let i=0;i<this.pieces.length;i++) {
      const pieceTransform=this.pieces[i].getTransform()
      const center=pieceTransform.getWorldPosition()
      const toCamera=cameraPosition.sub(center).normalize()
      const rotation=pieceTransform.getWorldRotation()
      const scale=pieceTransform.getWorldScale()
      const xAxis=rotation.multiplyVec3(new vec3(1,0,0))
      const yAxis=rotation.multiplyVec3(new vec3(0,1,0))
      const zAxis=rotation.multiplyVec3(new vec3(0,0,1))
      const halfExtent=0.5*(Math.abs(toCamera.x*xAxis.x+toCamera.y*xAxis.y+toCamera.z*xAxis.z)*Math.abs(scale.x)+Math.abs(toCamera.x*yAxis.x+toCamera.y*yAxis.y+toCamera.z*yAxis.z)*Math.abs(scale.y)+Math.abs(toCamera.x*zAxis.x+toCamera.y*zAxis.y+toCamera.z*zAxis.z)*Math.abs(scale.z))
      const badge=this.numberBadges[i]
      badge.getTransform().setWorldPosition(center.add(toCamera.uniformScale(halfExtent+0.8)))
      badge.getTransform().setWorldRotation(quat.lookAt(toCamera,vec3.up()))
      badge.enabled=this.pieces[i].enabled
    }
  }

  private nudge(x:number,y:number,z:number): void {
    if (!this.placement) return
    this.anchorPosition=this.anchorPosition.add(new vec3(x,y,z))
    for(let i=0;i<this.pieces.length;i++) {
      this.basePositions[i]=this.basePositions[i].add(new vec3(x,y,z))
      this.pieces[i].getTransform().setWorldPosition(this.basePositions[i])
    }
    for(const o of this.railObjects) o.getTransform().setWorldPosition(o.getTransform().getWorldPosition().add(new vec3(x,y,z)))
    this.refresh()
  }

  private rotateGuide(): void {
    if (!this.placement) return
    const yaw=quat.fromEulerAngles(0,Math.PI/2,0)
    for(let i=0;i<this.pieces.length;i++) {
      const p=this.basePositions[i].sub(this.anchorPosition)
      const rotated=new vec3(p.z,p.y,-p.x)
      this.basePositions[i]=this.anchorPosition.add(rotated)
      this.baseRotations[i]=yaw.multiply(this.baseRotations[i])
      this.pieces[i].getTransform().setWorldPosition(this.basePositions[i])
      this.pieces[i].getTransform().setWorldRotation(this.baseRotations[i])
    }
    this.faceLabelsToCamera()
    this.refresh()
  }

  private faceLabelsToCamera(): void {
    for(let i=0;i<this.pieces.length;i++) {
      const t=this.pieces[i].getTransform()
      const rotation=t.getWorldRotation()
      const scale=t.getWorldScale()
      const xAxis=rotation.multiplyVec3(new vec3(1,0,0))
      const zAxis=rotation.multiplyVec3(new vec3(0,0,1))
      const frontExtent=Math.abs(xAxis.z)*Math.abs(scale.x)*0.5+Math.abs(zAxis.z)*Math.abs(scale.z)*0.5
      const frontPosition=t.getWorldPosition().add(new vec3(0,0,frontExtent+0.6))
      for(let c=0;c<this.pieces[i].getChildrenCount();c++) {
        const label=this.pieces[i].getChild(c).getTransform()
        label.setWorldPosition(frontPosition)
        label.setWorldRotation(quat.quatIdentity())
      }
    }
  }

  private confirmPlacement(): void { if(!this.modeChosen)return; this.placement=false; this.placementStartPositions=this.basePositions.slice(); this.placementStartRotations=this.baseRotations.slice(); this.placementStartAnchor=this.anchorPosition; this.refresh() }
  private cancelPlacement(): void {
    this.placement=false
    this.basePositions=this.placementStartPositions.slice()
    this.baseRotations=this.placementStartRotations.slice()
    for(let i=0;i<this.pieces.length;i++) { this.pieces[i].getTransform().setWorldPosition(this.basePositions[i]); this.pieces[i].getTransform().setWorldRotation(this.baseRotations[i]) }
    this.anchorPosition=this.placementStartAnchor
    this.faceLabelsToCamera()
    this.refresh()
  }
  private recenter(): void { this.enterPlacement() }
  private enterPlacement(): void {
    this.placementStartPositions=this.basePositions.slice()
    this.placementStartRotations=this.baseRotations.slice()
    this.placementStartAnchor=this.anchorPosition
    this.placement=true
    this.refresh()
  }
  private markPlaced(): void { if(!this.modeChosen || this.placement || this.step>=6)return; this.realUndoNotice=false; this.step++; this.refresh() }
  private back(): void { if(this.step<=0)return; this.step--; this.realUndoNotice=this.mode==="Real-build"; this.refresh() }
  private restart(): void { this.step=0; this.restartPending=false; this.placement=false; this.modeChosen=true; this.realUndoNotice=false; this.refresh() }

  private refresh(): void {
    for(let i=0;i<this.pieces.length;i++) {
      const visible=this.modeChosen && (this.mode==="Preview stand-in" ? i<=this.step : i===this.step)
      this.pieces[i].enabled=this.step<6 && visible
      const visual=this.pieces[i].getComponent("RenderMeshVisual") as RenderMeshVisual
      if(visual && visual.mainMaterial) {
        const p=visual.mainMaterial.mainPass as any
        if(p.baseColor) p.baseColor=new vec4([new vec3(0.12,0.42,1),new vec3(0.12,0.88,1),new vec3(1,0.78,0.08),new vec3(1,0.78,0.08),new vec3(1,0.3,0.06),new vec3(0.12,0.9,0.35)][i].x,[new vec3(0.12,0.42,1),new vec3(0.12,0.88,1),new vec3(1,0.78,0.08),new vec3(1,0.78,0.08),new vec3(1,0.3,0.06),new vec3(0.12,0.9,0.35)][i].y,[new vec3(0.12,0.42,1),new vec3(0.12,0.88,1),new vec3(1,0.78,0.08),new vec3(1,0.78,0.08),new vec3(1,0.3,0.06),new vec3(0.12,0.9,0.35)][i].z,i===this.step?0.78:1)
      }
    }
    this.faceLabelsToCamera()
    this.updateNumberBadges()
    const labels=["Blue left foot","Cyan right foot","Yellow left support","Yellow right support","Orange body - turn 90 deg; final 8 cm edge spans both supports","Green head"]
    const status=this.restartPending?"Restart this build? Choose Confirm Restart or Cancel Restart." :!this.modeChosen?"Choose Preview stand-in or Real-build, then Continue.":this.step>=6?"BUILD COMPLETE - 6/6 - no active ghost. Back or Restart.":this.placement?"PLACEMENT - Adjust with X, height, depth and front arrow; then Confirm Placement.":"STEP "+(this.step+1)+" / 6 - "+labels[this.step]+(this.step===4?"\nPickup orientation to final placement: turn 90 deg. Final long edge = 8 cm.":"")
    const show=(i:number)=>this.restartPending?(i===15||i===16):!this.modeChosen?(i===0||i===1||i===17):this.placement?(i>=2&&i<=10||i===13):this.step>=6?(i===12||i===13||i===14):i===11||i===12||i===13||i===14
    if(this.statusObject) this.statusObject.getTransform().setWorldPosition(this.anchorPosition.add(new vec3(-12,-13,1)))
    let visibleIndex=0
    for(let i=0;i<this.railObjects.length;i++) {
      this.railObjects[i].enabled=show(i)
      if(show(i)) { this.railObjects[i].getTransform().setWorldPosition(this.anchorPosition.add(new vec3(12,-13-visibleIndex*2.7,1))); visibleIndex++ }
    }
    const statusText=status+(this.realUndoNotice?"\nBack selected: undo that physical placement yourself; it is not sensed.":"")
    this.instruction.text="GHOSTBUILD - "+this.mode+"\n"+statusText+"\nControls are learner-confirmed; no physical pieces are sensed."
    if(this.statusContent) this.statusContent.text="GHOSTBUILD - "+this.mode+"\n"+statusText
  }
}



















