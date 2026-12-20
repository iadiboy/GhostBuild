---
status: approved
---

# Design brief: GhostBuild

<!-- Draft provenance: Interaction, geometry, and flow choices below were supplied or confirmed by the learner. The adult beginner audience, clear-desk setup, and any values explicitly marked (default) are agent-selected design choices, not personal facts about the learner. Prototype dimensions are unvalidated. -->

## The one spatial moment
An adult beginner maker (designer-selected audience) sits or stands at a clear desk with six colored cuboid pieces laid to the left of a roughly 20 x 20 cm build footprint. At the center build origin, GhostBuild shows exactly one active translucent instruction ghost for the next piece, with a short orientation arrow, one-line instruction, and step count. In Preview stand-in mode, this one active ghost may coexist with previously confirmed solid virtual pieces. The key moment is step 5: the learner turns the orange body so its final 8 cm long edge spans both yellow supports and sees the exact placement. The 90-degree orientation cue describes the turn from the piece's pickup orientation to its final placement orientation, not a 4 cm final span. Both hands stay with the real pieces.

## Why it belongs on glasses
- Uses: draws in the world; leaves your body free.
- Why it's better than the phone or laptop version: the guide sits at the real desk build origin, so the learner can keep both hands on the physical pieces instead of looking away to a separate screen.

## Product or overlay
- Type: overlay: it guides assembly of a real six-piece desk creature.
- What the real version would sense: nothing; there is no piece, surface, or completion recognition.
- Stand-in for the preview: Preview stand-in mode uses procedural cuboids at the exact preset sizes and poses. Each Mark placed click confirms one step and retains that virtual piece. Real-build mode hides completed virtual ghosts and relies on the learner's explicit confirmation; it does not verify physical placement.

## Where things live
- Where the user is looking during the main task: down at the reachable desk build area and their hands.
- Build footprint: a 20 x 20 cm area at the learner's manually selected desk origin, with its front arrow aligned by the learner. After Confirm placement, the build origin and piece geometry remain fixed and world-anchored. Readable labels may face the camera without moving the origin or geometry. Position at a comfortable reach, roughly 0.6 to 1.0 m from the user's head (default), with height adjusted to the learner's desk (default range to tune in preview).
- Pieces and ghost: arranged within the footprint using the prototype geometry below. Show exactly one active next-piece instruction ghost at its build pose, translucent, with a short orientation cue. It may coexist with previously confirmed solid Preview stand-ins. The build origin and piece geometry stay fixed; readable labels may face the camera. (Default ghost opacity and cue size: tune for visibility in the additive preview.)
- Compact assembly rail: immediately to the right of the footprint, world-anchored, and visible throughout assembly; it never follows the head or covers the physical build. Keep controls large and forgiving. (Default rail width: 10 cm.)
- Placement controls: replace the assembly rail during alignment and remain beside the footprint, within the user's view.
- Six-piece deskbot preset, dimensions W x H x D in cm (agent-selected prototype dimensions; require physical proof-of-fit, with no block-brand compatibility claim):
  1. Blue left foot: 4 x 2 x 4.
  2. Cyan right foot: 4 x 2 x 4.
  3. Yellow left support: 2 x 4 x 2.
  4. Yellow right support: 2 x 4 x 2.
  5. Orange body: 8 x 2 x 4; its final 8 cm long edge spans both supports. Step 5 shows a 90-degree turn from the pickup orientation to the final placement orientation (not a 4 cm final span).
  6. Green head: 4 x 3 x 3, centered on the body.
- Foot/support centerlines are 5 cm apart. Feet sit on the desk, supports on feet, body on supports, head on body. The arrangement is about 9 cm wide and 11 cm high inside the 20 x 20 cm footprint.

## Hands and input
- Mode selection: choose Preview stand-in or Real-build before placement. Preview stand-in is the default on laptop and explains that confirmed physical pieces are represented by virtual blocks. Real-build is an explicit alternative for matching real props. Keep the selected mode labelled beside the guide throughout the session; no hot switching during assembly.
- Placement: enter Placement mode at first launch or Recenter. The learner drags the footprint center handle, rotates the front arrow, adjusts height/depth, and presses Confirm placement. Provide a Cancel action; Cancel keeps the old placement. Recenter moves the whole guide and preserves the current step.
- Assembly: one click/pinch on the large **Mark placed** button advances exactly one step. It is explicit learner confirmation, with no automatic verification.
- Back: restores the previous ghost. In Preview stand-in mode it removes the most recently confirmed virtual piece; in Real-build mode, prompt the learner to undo that physical placement themselves. Disabled at step 1.
- Restart: opens a small Restart/Cancel confirmation. Confirming returns to step 1 and clears Preview stand-ins while retaining the confirmed anchor. Restart stays in the selected mode.
- At 6/6, hide the active ghost, replace the instruction with a small completion badge, and offer Back and Restart.
- Core path: SIK pinch selection and Preview mouse clicks. Placement adjustments use mouse equivalents. Head-aim dwell is a later optional enhancement only if feasible and demonstrable; it is not eye tracking and is outside the MVP.
- Voice: none.

## When things show
- Mode selection: shows before placement; Continue opens the same Placement flow.
- Placement footprint and front arrow: show during initial alignment and Recenter until Confirm placement. Cancel preserves the previous placement.
- Current ghost and orientation cue: show until Mark placed; use a brief gentle transition on step change.
- Instruction and step count: show on the compact right-side rail throughout assembly.
- Completed pieces: hidden in Real-build mode; retained as labelled Preview stand-ins in Preview stand-in mode.
- Out-of-view attention cue: none needed; looking away naturally takes the guide out of view. No gaze sensing or automatic hide/show.
- Completion: at 6/6, replace the instruction with a small completion badge and show Back/Restart; no active ghost.

## Done criteria
Each one can be checked in Lens Studio's preview.
1. Mouse controls place, rotate, and height/depth-adjust the footprint. After Confirm placement, orbiting or moving the Preview camera leaves the guide fixed to that origin.
2. Exactly one numbered active next-piece ghost appears at the preset size and pose; previously confirmed solid Preview stand-ins may remain beside it. Step 5 clearly shows the body's final 8 cm long edge spanning both supports, with a 90-degree cue from pickup orientation to final placement orientation.
3. Each Mark placed click advances exactly one step. Labelled Preview stand-ins retain confirmed pieces, while Real-build mode hides completed ghosts.
4. Back restores the prior ghost and removes its stand-in; Recenter preserves progress; confirmed Restart clears stand-ins and returns to step 1 while keeping placement.
5. Six confirmations reach a clean 6/6 completion badge with no active ghost and no script errors.

## Out of scope
- Automatic piece recognition, desk detection, placement verification, or completion detection.
- Eye tracking, gaze sensing, automatic hide/show, or head-aim dwell in the MVP.
- Hot switching modes during assembly.
- Recordings, uploads, accounts, backend, or paid services.
- Claims of block-brand compatibility; the prototype dimensions need physical proof-of-fit.

## Risks and open questions
- Agent-selected prototype dimensions and the 5 cm support spacing need physical proof-of-fit with matching props.
- Real desk registration and world-anchor drift need real-world validation; the preview can demonstrate manual placement and anchor behavior, not prove physical registration or drift.
- Head-aim dwell is deferred and may not be demonstrable in Preview; do not describe it as eye tracking.
- The adult beginner audience and clear-desk setup are draft design defaults, not personal facts about the learner.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources
