# GhostBuild acceptance test results

Date: 2026-12-20  
Project target: SPECS / Spectacles (Editor API target readback 1)  
Preview: visible Preview 1, SPECS 27, Interactive, Sunlit Room, Front camera  
Input: SIK Pinch through PreviewInteractTool. Consecutive press tests were separated by more than 1 second.

## Five brief acceptance criteria

| # | Criterion | Result | Actual result and evidence |
|---|---|---|---|
| 1 | Place and adjust footprint; confirmed guide stays fixed when Preview camera moves | PASS | X, height, depth and 90-degree yaw controls were exercised in Preview 1. Recenter entered placement; X RIGHT moved body x=0 to x=2 cm; Cancel restored x=0 and original rotation. A camera orbit check changed Preview camera pose while guide transforms stayed fixed. Geometry unchanged in this pass. |
| 2 | One numbered active ghost at preset pose; retained stand-ins and step 5 bridge cue | PASS | Step 5 status showed the final 8 cm edge cue. Body is 8x2x4 cm, horizontal over both supports; head 4x3x3 cm; total build 9x11x4 cm. UIKit number badges 1–5 are readable on the retained Preview pieces. See devpost/ghostbuild-step5-labeled.png. |
| 3 | One advancement per Mark; Preview pieces persist; Real-build hides completed pieces | PASS | With badges active, four Mark Pinches advanced exactly step 1→2→3→4→5, with at least 3.1 seconds between inputs. Preview mode retained badges 1–5. A fresh Real-build run advanced to step 2 and showed only badge 2. The SIK Mark button remained reachable while badges were active. |
| 4 | Back, Recenter and Restart recovery boundaries | PASS | Back at step 1 left step 1 unchanged. Back at Real-build completion returned to step 6 with the physical-undo reminder. Recenter preserved the current step. Restart Cancel retained completion; Confirm Restart returned to step 1, retained Real-build mode and kept body anchor (0,7,-100) with identity rotation. |
| 5 | Six confirmations complete cleanly with no active ghost or GhostBuild errors | PASS | Preview mode reached BUILD COMPLETE - 6/6 - no active ghost after one Mark from step 6. Runtime query showed all six number badge objects disabled. No GhostBuild runtime errors appeared in post-compile Preview 1 logs. See devpost/ghostbuild-complete.png. |

## Recovery boundaries

| Boundary | Result | Readback |
|---|---|---|
| Placement Cancel restores previous placement | PASS | X RIGHT moved body x 0→2 cm; Cancel restored x=0 and identity rotation. |
| Back at step 1 is a no-op | PASS | Preview 1 remained at STEP 1 / 6 - Blue left foot. |
| Back at completion restores prior ghost | PASS | Real-build status returned to STEP 6 / 6 - Green head; badge 6 became active. |
| Recenter preserves progress | PASS | At step 1, Recenter entered Placement and Cancel returned to step 1. |
| Restart Cancel preserves current state | PASS | Cancel retained the Real-build completion card and body anchor. |
| Restart Confirm resets and retains mode/anchor | PASS | Status became Real-build step 1; body stayed at (0,7,-100), identity rotation. |
| Real-build Back explains physical undo | PASS | Completion Back status said the learner must undo the physical placement; the app does not sense it. |
| Physical placement/undo sensing | NOT RUN | No physical pieces are tracked; software records learner confirmation only. |
| Non-interactive number badges do not block rail input | PASS | UIKit Button.inputPaused=true on all badges. With labels 1–5 enabled, SIK Pinches on Mark still reached steps 2, 3, 4 and 5. |

## Geometry

- Build origin: world (0,0,-100) cm.
- Orange body: center (0,7,-100) cm, scale (8,2,4), identity rotation; mesh AABB [-4,6,-102] to [4,8,-98].
- Green head: center (0,9.5,-100) cm, scale (4,3,3), identity rotation.
- Combined mesh build AABB: [-4.5,0,-102] to [4.5,11,-98], dimensions 9x11x4 cm.
- Support centerlines x=-2.5 and x=+2.5 cm. The body's 8 cm local X edge spans both. The step 5 pickup cue is text and the final body remains horizontal.
- Number badges are independent world-space UIKit elements. Their positions use the Lens camera world position and the measured projected piece extent; their rotation faces the camera. The mesh geometry and recovery transforms were preserved.

## Saved implementation and runtime

- Controller: Assets/Scripts/GhostBuildController.ts, attached to the saved scene controller object.
- SIK press gate: 2.5 seconds. A prior run found duplicate advancement at shorter gates; the final sequential Preview 1 Mark test advanced one step per pinch.
- Six number badges use UIKit Button plus ElementContent, with inputPaused=true. They are independent of scaled piece parents and are enabled by piece/state. Legacy Text3D label children are disabled.
- Forced TypeScript recompile succeeded. Post-compile Preview 1 refresh/log collection had no GhostBuild errors. Current warnings include deprecated InteractionKit pinch APIs; a prior refresh also emitted SceneMaterialBatcher unbatched-visual warnings for the custom colored piece materials.
- Project saved through Editor API; target readback remained 1 (Spectacles).
- LEAF was not used; no plugin access was granted.

## Evidence files

- devpost/ghostbuild-step5-labeled.png — fresh Preview 1 step 5; readable labels 1–5, bridge geometry and cue.
- devpost/ghostbuild-step6-labeled.png — fresh Preview 1 step 6; readable labels 1–6.
- devpost/ghostbuild-realbuild-step2.png — fresh Real-build step 2; only current badge 2 visible.
- devpost/ghostbuild-complete.png — fresh Preview 1 completion; no number badge active.
- devpost/ghostbuild-labels-step1.png — Preview 1 step 1 label/state frame from earlier run.
- C:/Users/Govind/AppData/Local/Snap/Lens Studio/logs/LensStudioLog-2026-12-20-01-30-22-782-a18e6.txt — Lens Studio log with current Preview 1 refresh output.

## Interaction wrapper note

PreviewInteractTool intermittently returned Timed out waiting for onTriggerEnd for Continue, Confirm Placement, Back, Restart and some Mark actions. Each timeout was followed by a Preview 1 runtime query before any retry. Several timed-out pinches had completed, as shown by resulting status and scene state. Treat the queried status/scene as the outcome rather than the wrapper timeout alone.

## Published demo recording

[GhostBuild demo](https://www.youtube.com/watch?v=Y5GxGq9_4yc) is a native Lens Studio Interactive Preview recording. The final take `GhostBuild-demo-preview-20261220-01.mp4` is 91.6 seconds at 1392 x 1878 and 30 FPS. No physical glasses test was performed.
