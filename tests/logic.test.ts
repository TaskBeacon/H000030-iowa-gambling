import {describe, expect, it} from "vitest";
import type {ReducedTrialRow} from "psyflow-web";
import {ALL_DECKS, Controller} from "../src/controller";
import {summarizeOverall} from "../src/utils";

describe("Iowa payoff state", () => {
  it("preserves deck positions and money across blocks", () => {
    const c = new Controller({});
    const deltas = ALL_DECKS.map(deck => {
      const before = c.total_money;
      for (let k = 1; k <= 10; k++) {
        if (k === 6) c.start_block(1);
        expect(c.draw_from_deck(deck).draw_index).toBe(k);
      }
      return c.total_money - before;
    });
    expect(deltas).toEqual([-250,-250,250,250]);
    expect(c.draw_from_deck("deck_b")).toMatchObject({draw_index:11, loss:0});
  });
  it("distinguishes all omissions from zero accuracy", () => {
    const rows = [{timed_out:true, rt_s:null, advantageous_choice:null}] as unknown as ReducedTrialRow[];
    expect(summarizeOverall(rows,2000)).toMatchObject({timeout_count:1,mean_rt_ms:"—",adv_rate:"—",balance_end:2000});
  });
});
