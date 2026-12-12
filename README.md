# H000030 Iowa Gambling Task

HTML/browser preview of Iowa Gambling Task built with `psyflow-web`.
The stage order, deck outcome schedules, timeout behavior, and summary metrics are aligned to local `T000030-iowa-gambling`.

## Layout

- `main.ts`: task orchestration
- `config/config.yaml`: declarative config
- `src/controller.ts`: deck profiles and money update controller
- `src/run_trial.ts`: trial logic
- `src/utils.ts`: block/overall summary helpers

## Data and playback

Run with the shared psyflow-web runner and select `?task=H000030-iowa-gambling`. Demo rows carry `run_mode=demo`. The reduced export contains 100 decisions over two blocks, with the PsyFlow trial ID and subject ID. The display reads the current balance at each decision. Each deck advances independently across the break, cycling every ten draws. With the supplied profiles the ten-draw net totals are −250, −250, +250 and +250.

Timeouts leave the balance and all deck indices unchanged. They have no response, RT, or advantageous-choice classification. Only valid choices enter the advantageous rate. Deck quality is withheld until the final summary. Browser markers are software events.
