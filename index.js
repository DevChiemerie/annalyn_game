const knightIsAwake = true;

// A fast attack works only if the knight is asleep.
function canExecuteFastAttack(KnightIsAwake) {
    if (KnightIsAwake === true) {
        return false;
    } else {
        return true;
    }
}


const archerIsAwake = true;
const prisonerIsAwake = false;

// You can spy if at least one of the three characters is awake.
function canSpy(knightIsAwake, archerIsAwake, prisonerIsAwake) {
    if (knightIsAwake === true || archerIsAwake === true || prisonerIsAwake === true) {
        return true;
    } else {
        return false;
    }
}


// You can signal the prisoner only when the archer is asleep
// and the prisoner is awake to notice the signal.
function canSignalPrisoner(archerIsAwake, prisonerIsAwake) {
    if (archerIsAwake === false && prisonerIsAwake === true) {
        return true;
    } else {
        return false;
    }
}


const petDogIsPresent = true;

// You can free the prisoner if the dog is present and the archer sleeps,
// or if the prisoner is awake while both the knight and archer sleep.
function canFreePrisoner(knightIsAwake, archerIsAwake, prisonerIsAwake, petDogIsPresent) {

    if (petDogIsPresent === true && archerIsAwake === false) {
        return true;

    } else if (
        prisonerIsAwake === true &&
        knightIsAwake === false &&
        archerIsAwake === false
    ) {
        return true;

    } else {
        return false;
    }
}



// A SHORTER VERSION OF THE LOGIC ABOVE
export function canExecuteFastAttack(knightIsAwake) {
  return !knightIsAwake;
}

export function canSpy(knightIsAwake, archerIsAwake, prisonerIsAwake) {
  return knightIsAwake || archerIsAwake || prisonerIsAwake;
}

export function canSignalPrisoner(archerIsAwake, prisonerIsAwake) {
  return !archerIsAwake && prisonerIsAwake;
}

export function canFreePrisoner(
  knightIsAwake,
  archerIsAwake,
  prisonerIsAwake,
  petDogIsPresent
) {
  return (
    (petDogIsPresent && !archerIsAwake) ||
    (prisonerIsAwake && !knightIsAwake && !archerIsAwake)
  );
}