# A closer look at the opening

## Build 0.12

For a quick hands-on comparison, press R once at the title and enter the train with A. After the conversation, give the D-pad two very short taps. Stop and turn diagonally. Walk down to the newspaper and examine it with L. Hold B facing east, release and let the trolley pass in front of the character. Try braking within the width of a seat.

For the separate combat test, open Start and use R to return to room selection. Press B to clear the selection, L twice, then A. Walk right while winding up with B. Release near the officer. Let the first counterattack land. Try to win before the last few points of health tick away.

## What the reference play changed

In the opening of Mother 3, a trip across the cabin floor is made of small decisions. A brief tap gives the character room to turn and stop. The parent at the door reacts to what you were trying to do. Two neighboring animals supply two halves of an optional exchange. A family member demonstrates the dash in play. Later a fight ends with another conversation. These events made me want to check what else would respond.

I tried different B holds from the same point in the clearing. In that run a release after twelve display refreshes fell short and thirteen worked. This is a local observation. Input phase and update rate matter. Our charge now takes seven field updates, ordinarily about fourteen refreshes. The field samples and the screen refreshes are different clocks. Test a short tap, a deliberate hold and a brake after changing direction.

I also looked at how the two leads in Mario & Luigi Superstar Saga separate head, hands, shoes and costume in very little space. On our smaller hero the glasses are the biggest risk. A one-pixel gap between the eye and the rim matters more than a second reflection. Judge the face at native resolution before zooming in.

## Changes and their limits

| Area | What to look for | Remaining issue |
| --- | --- | --- |
| Opening, train and arrivals | A new title illustration, warm shafts of light, quieter floor seams, distinct seats and a readable foreground edge. The trolley should cover the boots as you pass. | The city behind the carriage windows is static. A separate moving distance layer would help establish travel. |
| Walking | Gordon has distinct diagonal poses in both outfits. The train, arrivals hall and plaza let him stop over part of a tile. The crowd reserves every cell touched by his shoes. | Elsewhere movement still completes a step. The transition is most obvious entering the back room. Preserve crate alignment if more rooms are converted. |
| Interaction | Look at the train seats. In Arrivals, check both the paper on the bench and the luggage near the newsstand. The second discovery depends on the first. The thread lasts for the visit. | A busy porter can block access for a moment. An occupied spot gives conversation priority. Try returning after the cart passes. |
| Back room, apartments and lab | Short contact shadows, stronger light direction, softer floors and distinct landmarks around the window, radiator, furniture and suit. | Many supporting citizens still share gestures. Give each recurring person a task that changes during a conversation. |
| Later areas | The civilian and HEV poses, notes and equipment carry forward. Check the gravity gun, Dog, boat and ladder from their own rooms. | The boat and helicopter have their own controls and combat rules. They did not receive the station's movement or a new encounter design in this pass. |
| Battle | Crowbar can pick up the pulse by holding R. L guards before contact or slows the HP reel afterward. A lethal strike arrests the reel immediately, even if you keep the combo going. | The player can keep hitting after enemy HP reaches zero. Check whether the finishing message makes that bonus window clear. |
| Field help | Start opens a character card, equipment and local notes. Move left or right for Pocket. Tea heals up to 24 HP and stays in the flask when already full. | The pocket is currently a single usable item. Maps, vehicles and rehearsal rooms can take priority over the quick Select check. |

## Why the station has a thread

Each end works alone. The map hints at a route, the bags hint at a person, and the two together let the player decide why somebody marked those towns. They are optional and the exit works without them. This is a small writing test for a larger question. When the player goes back for one more look, can the game acknowledge what they learned?

## What was verified

I compared mGBA captures across all 27 room selections, including the rehearsal spaces, and inspected the title, HUD, conversations and close-ups at integer scales. Host checks cover the routes and crates. Thirty emulator cases cover the intro, room entries, can, stacking, scanner, trials, combat, rail, boat, Water Hazard, Black Mesa East, misses and recovery. They use controller input and read the matching ELF for assertions.

The recorded run lasts about 70 seconds. It uses room selection to enter Ambush. The officer's hit would bring Gordon from 48 down to 36. In this run he holds on to 41. Another test finishes sooner, at 45. The recording is reproducible with the included controller script. Test coverage and captured frames cannot establish how comfortable the controls are on a physical D-pad. That still needs hands-on play.
