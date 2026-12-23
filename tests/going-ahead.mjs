// The event was canceled, so its own steps are closed (EVENT.canceled). The code for an event that goes
// ahead is still in the app and still tested: goingAhead runs a check as if there had been no cancellation.
import { EVENT } from '../public/src/data/event.js';

export function goingAhead(check) {
  EVENT.canceled = false;
  const done = () => { EVENT.canceled = true; };
  try {
    const result = check();
    if (result instanceof Promise) return result.finally(done);
    done();
    return result;
  } catch (error) {
    done();
    throw error;
  }
}

/** Wording that would invite people to a canceled event, or treat it as still to come. */
export const INVITES = /join the waitlist|not open yet|opens (soon|later|with|on|at|when|before|saturday|sunday)|will not go ahead|days to go|days away|under way|has ended|hears? first|become a sponsor|partner with us|to be announced|to be confirmed|being confirmed|confirmed (when|with) registration|(announced|published) (as|with|when|before|here first)|will be (announced|published|confirmed)|see you (on|at|in|there)|nothing is funded yet|register now|save your (seat|spot)|when registration opens/i;
