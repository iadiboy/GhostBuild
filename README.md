# GhostBuild

GhostBuild is a step-by-step mixed-reality build guide for Spectacles. It guides a learner through placing six numbered parts around a small block assembly, with two ways to use the experience: Preview stand-in mode retains the completed guide pieces, while Real-build mode displays only the current guide piece.

The learner advances the sequence with a manual Mark Placed action. GhostBuild does not detect, track, or validate physical pieces, so Real-build mode is a visual instruction aid rather than an automatic assembly tracker.

## What it includes

- Six numbered parts: two feet, two supports, an orange body, and a green head.
- Placement controls for X position, height, depth, and a 90-degree guide yaw.
- Confirm Placement, Cancel Placement, and Recenter actions.
- Manual Mark Placed and Back controls, plus Restart confirmation and cancellation.
- A step 5 cue that explains the 90-degree pickup orientation while keeping the final body horizontal.
- UIKit world-space number badges that face the Lens camera. Badges are input-paused so they do not intercept the control rail.

The measured build geometry is 9 x 11 x 4 cm. The orange body is 8 x 2 x 4 cm, centered at (0,7,0) cm relative to the build origin. The green head is 4 x 3 x 3 cm.

## Open and run

Open SPECS Base Template.esproj in Lens Studio 5.26.0.26121504. The project target is Spectacles. Use a SPECS 27 Interactive Preview and select either Preview stand-in or Real-build before continuing.

The controller is Assets/Scripts/GhostBuildController.ts. The project includes its Lens Studio package files under Packages, with the scene and authored assets under Assets.

## Verification

The saved test report records PASS for all five brief acceptance criteria. Tests used visible Preview 1 on SPECS 27 with SIK Pinch input. Fresh frames for the numbered step 5 and step 6 states, Real-build hiding, and completion are in devpost.

Physical piece tracking and physical fit are not verified. PreviewInteractTool intermittently timed out waiting for trigger-end; each affected action was checked against the Preview status and scene state. Runtime warnings noted in the test report are package warnings, not GhostBuild errors.

See devpost/design-brief.md, devpost/test-results.md, and devpost/clad-workflow-verification.md for the approved brief and test details.

## Published demo

Watch the native Lens Studio Interactive Preview recording: [GhostBuild demo](https://www.youtube.com/watch?v=Y5GxGq9_4yc). The final take is `GhostBuild-demo-preview-20261220-01.mp4`: 91.6 seconds, 1392 x 1878 pixels, 30 FPS. No physical glasses test was performed.
