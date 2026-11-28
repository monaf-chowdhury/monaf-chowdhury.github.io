// CoLaP project page: Examples 1 and 2 of the paper, computed exactly. All times are in action chunks.
// Ice (Ex. 1): the direct path takes 10 chunks and falls through the ice with probability p. A fall strands the agent
// for the rest of the episode, so it costs tau = L = 50. A detour around the ice takes D chunks.
//   one predicted future      the mean future shows no fall              -> 10
//   symmetric time-to-goal    a fall adds at most one chunk (Eq. 8)      -> at most 10 + p
//   expected time (CoLaP)     (1 - p) * 10 + p * L
// Locked door (Ex. 2): either door reaches the goal in 10 chunks, and one of them is locked at random. Picking the
// locked one costs w more chunks to walk to the other. A switch that shows the lock costs a detour of s chunks.
//   guess a door                          10 + w / 2
//   visit the switch, then guess anyway   s + 10 + w / 2   (how one action sequence values the visit)
//   check the switch, then choose         s + 10           (branching)
(function () {
  "use strict";

  var root = document.getElementById("pp-colap-examples");
  if (!root) return;

  var DIRECT = 10;
  var L = 50;
  var DOOR = 10;
  var ICE_SCALE = 50; // bars span 0 to L chunks
  var DOOR_SCALE = 30; // the largest door value is s + 10 + w / 2 = 10 + 10 + 10

  function q(sel) {
    return root.querySelector(sel);
  }

  function row(name) {
    var el = q('[data-row="' + name + '"]');
    return { v: el.querySelector("[data-v]"), pick: el.querySelector("[data-pick]"), bar: el.querySelector(".pp-readrow-bar") };
  }

  function paint(r, value, scale, pick) {
    r.v.textContent = value.toFixed(1);
    if (r.pick) r.pick.textContent = pick;
    r.bar.style.width = Math.min(100, (value / scale) * 100) + "%";
  }

  function choose(name, on) {
    var el = q('[data-route="' + name + '"]');
    if (el) el.classList.toggle("is-chosen", on);
  }

  function chunks(x) {
    return (Math.round(x * 10) / 10).toString();
  }

  // ------------------------------------------------------------------ ice ----
  var pIn = q("[data-p]");
  var dIn = q("[data-detour]");
  var pOut = q("[data-p-out]");
  var dOut = q("[data-detour-out]");
  var pLabel = q("[data-p-label]");
  var dLabel = q("[data-detour-label]");
  var iceSummary = q("[data-ice-summary]");
  var ice = { one: row("one"), sym: row("sym"), exp: row("exp"), detour: row("detour") };

  function updateIce() {
    var p = parseFloat(pIn.value);
    var D = parseInt(dIn.value, 10);

    var one = DIRECT;
    var sym = DIRECT + p;
    var exp = (1 - p) * DIRECT + p * L;
    var breakEven = (D - DIRECT) / (L - DIRECT);
    var colapCrosses = exp < D;

    function pick(cost) {
      return cost < D ? "crosses" : "goes around";
    }
    paint(ice.one, one, ICE_SCALE, pick(one));
    paint(ice.sym, sym, ICE_SCALE, pick(sym));
    paint(ice.exp, exp, ICE_SCALE, pick(exp));
    paint(ice.detour, D, ICE_SCALE, "");

    pOut.textContent = p.toFixed(2);
    dOut.textContent = D + " chunks";
    pLabel.textContent = "falls with p = " + p.toFixed(2);
    dLabel.textContent = "detour · " + D + " chunks";
    choose("cross", colapCrosses);
    choose("detour", !colapCrosses);

    if (p === 0) {
      iceSummary.innerHTML =
        "With no chance of falling the crossing is simply shorter, and every scorer takes it. Raise the fall probability to see the " +
        "scores come apart.";
    } else if (colapCrosses) {
      iceSummary.innerHTML =
        "At p = " +
        p.toFixed(2) +
        " the risk is worth taking. The crossing costs <b>" +
        chunks(exp) +
        " chunks</b> in expectation against <b>" +
        D +
        "</b> for the detour, so every scorer crosses. Crossing stops paying above p = " +
        breakEven.toFixed(2) +
        ".";
    } else {
      iceSummary.innerHTML =
        "One predicted future charges the crossing 10 chunks and the symmetric score at most " +
        chunks(sym) +
        ". Both are below the " +
        D +
        "-chunk detour, so both planners cross and fall in " +
        Math.round(p * 100) +
        "% of episodes. Averaged over outcomes the crossing costs <b>" +
        chunks(exp) +
        " chunks</b>, so CoLaP goes around. Crossing only pays while p &lt; " +
        breakEven.toFixed(2) +
        ".";
    }
  }

  // ----------------------------------------------------------------- door ----
  var sIn = q("[data-switch]");
  var wIn = q("[data-walk]");
  var sOut = q("[data-switch-out]");
  var wOut = q("[data-walk-out]");
  var sLabel = q("[data-switch-label]");
  var wLabel = q("[data-walk-label]");
  var doorSummary = q("[data-door-summary]");
  var door = { guess: row("guess"), ol: row("ol"), check: row("check") };

  function updateDoor() {
    var s = parseInt(sIn.value, 10);
    var w = parseInt(wIn.value, 10);

    var guess = DOOR + w / 2;
    var ol = s + DOOR + w / 2;
    var check = s + DOOR;

    paint(door.guess, guess, DOOR_SCALE, "");
    paint(door.ol, ol, DOOR_SCALE, "");
    paint(door.check, check, DOOR_SCALE, "");

    sOut.textContent = s + (s === 1 ? " chunk" : " chunks");
    wOut.textContent = w + (w === 1 ? " chunk" : " chunks");
    sLabel.textContent = "switch · +" + s;
    wLabel.textContent = "+" + w + " if locked";
    choose("switch", check < guess);
    choose("guess", check >= guess);

    if (check < guess) {
      doorSummary.innerHTML =
        "Checking the switch costs <b>" +
        chunks(check) +
        " chunks</b> against <b>" +
        chunks(guess) +
        "</b> for a guess, so a branching plan looks first. One action sequence has to pick its door before it sees the switch, " +
        "so to it the visit is " +
        s +
        " wasted " +
        (s === 1 ? "chunk" : "chunks") +
        " (" +
        chunks(ol) +
        ") and it guesses. Looking first pays while the detour is shorter than half the walk back, s &lt; w / 2 = " +
        chunks(w / 2) +
        ".";
    } else {
      doorSummary.innerHTML =
        "Here the switch costs more than it saves: <b>" +
        chunks(check) +
        " chunks</b> to check against <b>" +
        chunks(guess) +
        "</b> to guess, so even a branching plan guesses. Information pays only when it changes what the agent does next, " +
        "which needs s &lt; w / 2.";
    }
  }

  pIn.addEventListener("input", updateIce);
  dIn.addEventListener("input", updateIce);
  sIn.addEventListener("input", updateDoor);
  wIn.addEventListener("input", updateDoor);
  updateIce();
  updateDoor();
})();
