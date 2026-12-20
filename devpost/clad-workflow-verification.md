# CLAD workflow verification

## Project and verification environment

- Project: SPECS Base Template.esproj
- Lens Studio: 5.26.0.26121504
- Target: Spectacles (SPECS)
- Preview used for interaction checks: visible Preview 1, SPECS 27, Interactive, Sunlit Room, Front camera
- Input: SIK Pinch through Lens Studio Preview interaction tools
- Saved test record: devpost/test-results.md

## Implementation workflow

The first delegated builder workflow failed. The completed scene and controller were then authored and checked through direct Lens Studio MCP and Editor API calls, with the installed CLAD build and Preview guidance used for the build and verification process. The final interaction checks used the visible SPECS 27 Preview 1. No LEAF permission was granted.

The controller is Assets/Scripts/GhostBuildController.ts. It creates the UIKit rail and state card at runtime. Number badges are independent world-space UIKit Button and ElementContent objects, positioned and oriented from the Lens camera and piece bounds. Their Button.inputPaused property is true, preserving the visual while suppressing input. The badge state follows the active piece and the selected mode.

## Learner flow and controls

1. Choose Preview stand-in or Real-build, then Continue.
2. Adjust the guide with X Left/Right, Height Up/Down, Depth Near/Far, and Front Arrow 90 Deg.
3. Confirm Placement or Cancel Placement. Recenter reopens placement at the current step.
4. Pinch Mark Placed to confirm one step manually. Back moves to the preceding guide. Restart opens a confirmation with Cancel Restart and Confirm Restart.

Preview stand-in mode retains earlier confirmed guide pieces. Real-build mode shows the current guide only and explains that the learner must physically undo a build when using Back. Mode cannot be hot-switched after Continue. No piece sensing is implemented, and completion means six learner confirmations rather than measured physical assembly.

## Acceptance results

| Brief criterion | Result | Evidence |
|---|---|---|
| Placement controls and camera-fixed anchor | PASS | X, height, depth, yaw, Cancel, and camera orbit checks are recorded in devpost/test-results.md. |
| Numbered guide, retained Preview stand-ins, horizontal step 5 body | PASS | devpost/ghostbuild-step5-labeled.png. The body is 8 x 2 x 4 cm and its 8 cm edge spans both support centerlines. |
| Exactly one step per Mark; mode visibility behavior | PASS | Four sequential Preview Pinches advanced steps 1 through 5 one at a time. devpost/ghostbuild-realbuild-step2.png shows Real-build with only badge 2. |
| Back, Recenter, Restart Cancel and Confirm | PASS | Status and transform readbacks are detailed in devpost/test-results.md. Restart Confirm retained the Real-build mode and anchor. |
| Completion without an active ghost or GhostBuild error | PASS | devpost/ghostbuild-complete.png. Runtime status was BUILD COMPLETE - 6/6 - no active ghost. |

A fresh step 6 image showing all six labels is devpost/ghostbuild-step6-labeled.png.

## Runtime observations and limits

- Forced TypeScript recompilation succeeded after the final badge change.
- SIK Pinch testing with visible badges confirmed that input-paused badges did not block the Mark Placed rail button.
- PreviewInteractTool intermittently timed out waiting for trigger-end. State and scene readbacks were used before deciding whether an action completed; timeout by itself was not treated as a failed application action.
- InteractionKit emitted deprecated pinch API warnings. A prior refresh also reported SceneMaterialBatcher warnings for the custom colored piece visuals. No GhostBuild runtime error was reported.
- Physical assembly, physical undo, fit, and comfort on a paired device were not tested or sensed.

## Published demo and workflow source hashes

The published [GhostBuild demo](https://www.youtube.com/watch?v=Y5GxGq9_4yc) is a native Lens Studio Interactive Preview recording. Final take: `GhostBuild-demo-preview-20261220-01.mp4`, 91.6 seconds, 1392 x 1878 pixels, 30 FPS. No physical glasses test was performed.

The installed CLAD guidance files used for this workflow were read locally. SHA256 values:

- `C:\Users\Govind\.codex\plugins\cache\ls-extensions\ls-clad\1.2.1\skills\specs-build-experience\SKILL.md` — `18202C0471585F455F0B0622189F876D8871933919E4440D32DAB5DDF9ADF698`
- `C:\Users\Govind\.codex\plugins\cache\ls-extensions\ls-clad\1.2.1\skills\preview-inspection\SKILL.md` — `B705357009BBC8A7C29BDD6DD0433B91A86FACF14C8A749DA2515F5102B559DA`
