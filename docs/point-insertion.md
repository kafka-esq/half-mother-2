# Point Insertion | Picture and sound notes

The reference run lasts 9 minutes 44 seconds. These times follow that recording, including its loading pauses. The review used frames sampled across the whole run, closer inspection of key actions and continuous audio. The sounds in the last column are design proposals unless the build notes say otherwise.

## The opening and the station

| Time | Picture and sound in the recording | RPG treatment |
| --- | --- | --- |
| 0:00–0:17 | A few seconds of quiet. Flutter, a low hollow tone, then a very close voice. The title gives way to a single green eye. | Start in darkness. Give the eye a separate, full-size drawing. Let the voice have space, even when represented by captions. |
| 0:17–0:38 | A face against black, fine outward streaks, a laboratory and a vertical beam seen through the face. Pronounced breaths between phrases. The skin loses colour and briefly reverses value. | Show the laboratory as an intrusive memory. Displace scanlines only at transitions, preserve the gaze, and invert the portrait palette independently of the type. |
| 0:38–0:59 | The city passes through his face. His final words continue over black. A thin, high ringing sound hangs overhead. | Let the screen go dark before the line ends. Use the same tower again in daylight when the player finally gets outside. |
| 0:59–1:36 | Train horn, rolling wheel noise, old red seats and pale metalwork. A passenger notices the newcomer. Braking rises to a squeak, then a heavy release, hiss and a bright camera exposure. | Carry the horn over the cut. Let two rail impacts at a time establish the speed. Leave a clear route past the seats. Use the camera flash again as a warning in the station. |
| 1:36–2:15 | The welcome broadcast fills the space. A guard cuts in, then a woman by the baggage carts asks about the train. Footsteps, small chirps and the PA become distant through the passage. | Keep the warm station cue. Small conversations should keep happening in sight of the official welcome. An empty baggage trolley should tell the player where passengers came from. |
| 2:15–2:45 | Fences funnel travellers into inspection. The PA gives way to clipped radios, a recurring electronic chirp, mechanical latches and a direct order. | The long public aisle contracts to a single gate. Let an officer interrupt forward movement. Keep airborne scanners separate from this scripted encounter. |
| 2:45–3:18 | A detainee protests behind a door. Repeated beeps, knocks and locks. A stained chair under a lamp, another officer offering help, a demand for privacy and an electronic squeal. | The person behind the door sells the threat. Have the second guard leave before the mask comes off. A relay sound marks the voice changing. |
| 3:18–3:35 | The voice is suddenly ordinary. The old joke comes before the name, followed by an apology. There is a clattering metal bucket in this particular run. | Keep the joke in that order. Let the player walk over to continue the conversation. The bucket appears to be player experimentation, so it need not become an objective. |
| 3:35–4:15 | A bank of blue monitors. The doctor sounds hollow and distant. Barney turns back to the player. The doctor's face disappears before the next instruction. | Give the display idle, speaking and listening states. Turn it off after the goodbye. Keep the exchange about the express, Alyx and the danger of checkpoints. |
| 4:15–4:40 | Banging at the door breaks the calm. A hurried invitation into storage. Wood scrapes and lands with a thud as the player reaches the window. | Use the pounding as a cue to act. A two-crate puzzle requires pulling one crate out of a bad position. Give hints on request and allow a reset. |
| 4:40–5:04 | A sudden drop, a sharp break, barrel knocks, brittle clinks, a door and a climb through a dim stairwell. | Leave a short, quiet landing between the escape and the next order. The yard is still compressed in this build. |
| 5:04–5:28 | A guard at the bin, a short radio command and the PA coming back into earshot. The player provokes the guard and retreats. | Make compliance a real choice. Hold the can in both hands. A throw at the officer leads to the baton encounter. Running is the unarmed option. |

## From the plaza to the cut

| Time | Picture and sound in the recording | RPG treatment |
| --- | --- | --- |
| 5:28–5:59 | Daylight, striped pavement, wires and the tower. A sweeping sound, distant horns and a broadcast falling away around a corner. A guard blocks one door. | The tower repeats the opening image. Use the crosswalk and long shadows to lead toward a side street. Leave time to look around. |
| 5:59–6:30 | Metal ladder contact, a narrow alley, a vehicle ahead and a dispatch call. Two neighbours worry about their block. A playground sits in afternoon light. | A short detour through a yard should feel almost safe. Make the conversation optional and let the dispatch signal arrive before the raid. |
| 6:30–7:08 | A latch, voices through walls, a violent door impact, radios and breaking glass. The same broadcast is now coming from a small television in a home. | Bring back the station PA with a smaller, thinner sound. Use doors and movement in adjacent rooms to show where trouble is spreading. |
| 7:08–7:39 | A calm automated warning competes with residents calling out directions. Running feet, impacts, glass and a metal stair enclosure give way to the attic. | Residents open the next route. A door closing behind the player buys time. Avoid initiating a menu battle in every corridor. |
| 7:39–8:13 | A rising warning tone, open sky and pitched roofs. Rotor pulses swell and recede through sudden shots and hits. The player enters a window. | Make the roof a traversal challenge. Let a shadow, moving debris and a rising rotor sound announce a dangerous stretch before damage becomes possible. Keep the route readable with sound muted. |
| 8:13–8:38 | Wood floors and radio bursts return. Officers close in, a baton hits, vision goes white. Shouts and impacts carry on before a near-silence. | Use one sustained wash to hide the change of actors. Let the rescue take place by sound. Resist giving away the rescuer in advance. |
| 8:38–9:00 | A face close to the camera, an alarm at intervals, an elevator switch and an opening freight gate. | A calm face should be the first clear thing after the white exposure. Give the player time to approach the lift. |
| 9:00–9:44 | Gate slam, motor vibration, a small chime and running footsteps. A passing joke, a heavy door, then a tight corridor where the guide turns back. | Let the lift conversation restore a human pace. A guide walks, waits and looks back at a threshold. End with a clear direction toward the next section. |

## Build 0.5

The ROM implements the opening, train, station, inspection, call, crate puzzle, can choice, both encounters and a compact plaza. The route beyond it is a temporary tenement chase and rescue. The full yard, apartment raid, rooftop route and lift sequence remain open. The station scanner can approach an idle player, a deliberate change from the recording's immediate exposure at the train door.

Sound in this build includes the low flutter, horn, rail bed, arrival cue, small radio effects, shutter, mask relay, pounding, tin impacts, interface and battle sounds. These are synthesized assets. There is no sampled dialogue or audio from the reference video. The station cue is unchanged. A longer-term sound pass should compare a sequenced version with the current render at matched volume, including the decay tails and low background texture.

## Playback checks

- Start a new game. Check the eye, broken projection, monochrome reversal, city image, darkness and horn against the text.
- Walk through arrivals without pausing. Linger on the return trip or in a test room to see the scanner descend. Move before the shutter to break focus.
- Watch an NPC walking through a turn. Feet move along the direction of travel. Floor shadows stay behind all bodies.
- Let the second officer leave. Approach Barney and check that the screen shows the caller only during the call.
- Solve the room once with several pulls and once with a single pull. Test the trash can and the officer on separate runs.
- Let each automatic encounter finish without touching the controls. Check armed combat separately in Ambush.

## Build 0.6

The plaza now leads into a courtyard with a guarded door, swings and two neighbours. A separate blue-lit doorway opens into an apartment. Try turning off the TV. Two residents point the way upstairs. Time the exposed crossing of the planks between roofs, enter through the yellow-marked window and walk around the shipping cases.

Officers intercept Gordon inside. A sustained white exposure and impacts cover the rescue. Alyx addresses him, walks to the switch and opens the freight lift. The player follows her inside. The conversation continues on the way down. The demo ends before the lab.

This condenses several alleys and apartment floors into small playable rooms. The timing hazard, optional TV interaction and first-aid case are adaptations. The normal route stays unarmed. The two [exercise rooms](playtest.md) are separate from the narrative.

Maxmod now plays the score. The three cues use note events and pitched instruments. Train, indoor and opening ambience are rendered textures. The rotor sweep, burst, gate, bell and other effects are separate one-shots. The cue is designed to preserve the old arrangement, with tracker quantization and new envelopes changing some attacks and tails.

## Build 0.7

Barney's privacy line shuts off the camera. The monitor wakes for the call. The desk now blocks the end of the window wall. Gordon moves with a crate, and the two crate positions sit flush beneath the open sill. The floor is unmarked. The can spins when thrown and bounces after striking the officer. Scanner and officer encounters have separate reactions to a normal hit, a counterattack, a successful escape and a finishing blow. The elevator now leads into [A Red Letter Day](red-letter-day.md).

## Build 0.8

The third crate makes the window a two-height staircase. Build on either side of the opening. The scanner can turn fully sideways, close its lens and turn its back. Its flash and the officer’s stun each play inside a short automatic encounter. The field remains visible through a single fade back. The campaign no longer offers a test crowbar. The [next combat chapter](route-kanal.md) starts beyond the boards.
