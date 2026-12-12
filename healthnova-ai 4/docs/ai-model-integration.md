# AI model integration

No trained medical model is included.

Before connecting a model:
1. Confirm rights to use the model and training/evaluation data.
2. Document intended use and limitations.
3. Validate input preprocessing and output schema.
4. Evaluate performance on representative, appropriately governed data.
5. Record model name, version, configuration and evaluation evidence.
6. Add uncertainty only if the model actually supplies a calibrated measure.
7. Route results for qualified professional review where appropriate.
8. Return `not_configured` or `unavailable` on any missing dependency or failed inference.

Never substitute image heuristics or fabricated outputs for medical inference.
