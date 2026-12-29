---
title: Out of the dry dock
date: 2026-12-29 05:30:00 -0600
lead: A Frigate at arm’s length, a Skiff at ninety metres and the problem of keeping a lantern visible in a storm.
cover: fleet/fire
---

Look under the Frigate in the picture above. The sea has an edge.

That’s **Beauty Studio**, the tool behind the ship portraits here. I can hold a broadside at the moment the guns kick back, move the camera around it, then put the ship back exactly where it was. The little white hulls in the selector come from the same models. The [sailing pictures]({{ '/gallery/' | relative_url }}) show what you actually see from the helm.

{% include figure.html file="fleet/wardrobe" clip=true text="A turntable test. Watch the paint change as the ship turns." %}

One early lighting problem was easy to miss. The soft edge of a light looked good across a sail but swallowed a narrow handrail. The studio can now narrow that fade over thin parts. You can set up a camera move on a timeline, track a fitting, pose a broken mast or arrange up to twelve models together. Saving the setup lets you come back for the same shot after a change.

## How old is this coat of paint?

Six modular hulls now keep their size from the dock to the fight. The camera moves to fit them. Up close you can see the wheel, the twin compasses and the joints where the cabin meets the deck. A shared library gives the shipwright and the dock builder the same starting oak, right down to the scale of the grain.

{% assign paint = site.data.compare | where: "after", "fleet/trim" | first %}{% include pair.html pair=paint %}

You can weather the planks and the painted strip separately. One of the eleven trims can stay bright while the coat below chips away. Look near the waterline for barnacles. Higher up, split a sail into two prints and stitch one emblem across the seam. The [Shipyard]({{ '/shipyard/' | relative_url }}#sails) has close-ups.

Paint can suggest an old fight. A fresh hit leaves its own mark. Boards open on the side that took the blow. Gaps spread as hull strength falls through three quarters, half and a quarter. The landings stay under the stairs. A sail keeps its tears as the mast goes over, then the cloth darkens in the water.

{% include figure.html file="fleet/fall" clip=true text="A Frigate in a damage test. Follow the foremast down over the rail." %}

## A glancing blow

A gust used to burst over empty water when it just clipped a hull. Now three pale folds show its path and the wind wraps around the point of contact. Its reach and damage are unchanged. Lightning reaches farther into the sky, and spray fans out when a ship lands hard, followed by the sound of the wash.

{% include figure.html file="fleet/gust" clip=true text="Wind scythes at one fifth speed on earlier hulls. Compare the smaller ship on the right with the same hit on the left." %}

## What can we leave out at ninety metres?

The enemy Skiff started at 10,164 triangles. The first pass brought that down to 5,626. Then we put a carved serpent on the bow. The ornament cost 218 triangles, bringing the Skiff back to **5,844**. On the Brig we had to narrow the serpent’s crown to keep a horn clear of the rigging.

The guns can lose detail while keeping their muzzles in place. In a separate rigging test, interlocking chain links gave way to simpler lines. For a moment you could see both sets at once. Measuring from the same point on the ship fixed the overlap.

At 45 metres five of the six hulls actually cost a little more to draw. At 120 metres all six cost less. Counting triangles tells us how much geometry the camera sees. For frame time we need the whole fleet.

Windows builds can now share wave and wake calculations across ships. Aiming marks, cyclone effects and lanterns update once per drawn frame, even when the game has to catch up on several steps of steering and combat. The script version still works. Testing both routes from a fresh captain to Home Waters caught a first-launch bug in the empty crew list.

An early 21-ship test cut the average time spent on each physics step at 1080p from 6.01 to 5.49 milliseconds. It also needed more frames to catch up, and the two battles landed different hits. For the next test we used the open-deck Frigate and checked the ship, combat and ice records over 2,640 forced steps at each resolution. They matched.

In the timed storm replay with 21 ships, the new code took the average from **42.42 to 60 frames per second** at an internal 3440 × 1440. At 1080p the same comparison went from 59.84 to 60. In a separate stress test with 50 ships and twelve islets at 1080p, it went from 17.36 to 41.42. Those are individual runs on a 1080p, 120 Hz display with the same orders and the same ship models on both sides. We still see uneven frames and an occasional jump in movement.

One lesson from a separate experiment was to keep the lanterns. Dimming them nearly erased a ship behind a cyclone. We also tried drawing splashes on the graphics card and reusing the warning arcs. A comparison caught a missing line just one pixel wide.

In another test on a 240 Hz display, reading the rudder earlier cut the median time from a replay command to the first matching frame at 1080p from 39.92 to 21.02 milliseconds. It also changed how the ship moved. That’s still in the lab. The replay can’t tell us how a real controller feels.

[Compare the damage stages]({{ '/compare/' | relative_url }}) or [see what we’re testing next]({{ '/roadmap/' | relative_url }}).
