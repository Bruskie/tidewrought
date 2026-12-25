---
title: From a flat sea to TideWrought
lead: Nine days ago this was one block ship and some buoys. The first entry covers everything since, and the new name.
cover: clips/dusk-ships
cover_clip: true
---

The game has a name. What started as Abyssal Armada is now **TideWrought**, and it has enough in it to be worth showing. This first entry catches up on December 16 to 24. From here on, entries come about once a week and cover only what is new.

## It started with steering

The first version was a ship made of blocks, a flat sea and a few buoys to steer around. No enemies and no magic. If turning a heavy ship was not fun by itself, nothing on top of it would help. It was fun, so guns came the same day.

{% include figure.html file="archive/c-turn" text="December 16. The whole game." %}

## Then the sea took over

A naval game stands or falls with its water. The waves carry the ships, slow them on the climb and break on shores. Weather runs from calm to tempest, and the time of day changes with it. A rogue wave and a whirlpool proved that spells could shape the water, and that became a rule: every spell has to leave a mark on the sea.

{% include figure.html file="clips/wave-to-shore" clip=true text="A rogue wave reaching land, before and after it learned to break." %}

## Six seas

Voyages now cross the open sea, a graveyard of ships, the bones of leviathans, a drowned city, a burning sea and a frozen one. Some early ideas did not survive. A bright coral reef was pretty and completely wrong for the mood, so it is in the archive now.

{% include figure.html file="seas/frozen" text="The Frozen Sea, the newest of the six." %}

## Something to fight

Named foes can be hunted or practiced against, from the Raid Leader to the kraken. This week most enemy ships and all six sea monsters got proper models. The Raid Leader below is one of them. All of these ships are works in progress. Their models still need cleaning up, and the rest of the art is not final either.

{% assign leader = site.data.compare | where: "title", "The Raid Leader" | first %}{% include pair.html pair=leader %}

{% include figure.html file="clips/lineup-monsters" clip=true text="The six sea monsters, with the three ambushers below them." %}

## A harbor to come home to

Saltmourn replaces the old list of buttons. The chart house holds the voyages, the dry dock holds your ship, and the shipyard lets you swap hull, sails, guns, figurehead, stern and more. Each part changes how the ship sails and how it looks.

{% include figure.html file="gallery/harbor-arrival" text="Saltmourn by night." %}

## What comes next

The goal right now is a playable alpha with everything in place. On the way there:

- Better water, starting with the foam behind the ships.
- Faster physics, so the biggest storm battles can hold 60 frames a second. They do not yet.
- Real hulls for the five boss ships that still sail as blocks.
- Better textures and models for the islands and everything on them.

Then comes beta, for fine tuning and for better visuals and performance across the board. After that the plan is early access, to build the game further with community feedback before release. There will be playtesting along the way. The [roadmap]({{ '/roadmap/' | relative_url }}) shows every stage.
