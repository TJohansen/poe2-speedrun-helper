// The campaign marker belongs to the profile, independent of the viewed act
// and each act's last visited stop. The route excludes post-campaign boons.
function nextPending(profile, route, index) {
  while (index < route.length - 1) {
    const zone = route[index]
    if (!zone.tasks.every((_, i) => profile.checks[zone.id]?.[i])) break
    index++
  }
  return route[index].id
}

// Older saves recorded what the player checked, but only where they browsed.
// A partial stop is still in progress. A completed one points to the next stop.
export function inferProgress(profile, route) {
  for (let index = route.length - 1; index >= 0; index--) {
    const { id } = route[index]
    if (profile.checks[id]?.some(Boolean) || profile.picks[id]?.some(Boolean) || profile.beacons?.[id] ||
        profile.maps?.[id] || profile.acolytes?.[id]) {
      return nextPending(profile, route, index)
    }
  }
  return route[0].id
}

// Call after a positive check or selection, never on a plain navigation event.
export function updateProgress(profile, route, id, action = 'work') {
  const index = route.findIndex(zone => zone.id === id)
  if (index < 0) return
  if (action === 'set') {
    profile.progress = id
    return
  }
  // Skipping a stop while browsing elsewhere must not move the marker.
  if (action === 'skip' && profile.progress !== id) return
  if (index < route.findIndex(zone => zone.id === profile.progress)) return
  const skip = action === 'skip' && index < route.length - 1
  profile.progress = nextPending(profile, route, skip ? index + 1 : index)
}
