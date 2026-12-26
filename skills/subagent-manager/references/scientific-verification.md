# Scientific verification

Agree on the decisive checks before delegating expensive work. Keep each conclusion tied to its observation, source location, conditions and uncertainty. Distinguish reported values, new calculations, reconstructions and proposed explanations. A review assignment alone does not authorize a production run.

## Choose checks by deliverable

| Deliverable | Evidence for acceptance |
|---|---|
| Literature review | Locate the passage, figure, table or supplement in the correct version. Check what was measured, what the authors inferred and what they cited from elsewhere. Match conditions and scope to the claim. |
| Physical argument | Define the coordinate system, signs, units, assumptions, symmetries and boundary conditions. Try a limiting case, independent derivation or counterexample that could change the result. |
| Simulation | Trace the plotted quantity to the model, geometry, materials, solver, study and dataset. Inspect residuals, conservation, mesh or time-step sensitivity and a reference case where applicable. Label postprocessed fields explicitly. |
| Data analysis | Reconcile input IDs with output rows. Check transformations, units, exclusions, missing values, independent samples and uncertainty. Separate interpolation within one observation series from prediction on new samples. |
| Scientific figure | Compare the plotted series with the source arrays. Check units, scales, normalization, color limits, panel labels, legends and caption. Inspect the rendered artifact when appearance matters. |
| Numerical code | Identify the code and environment actually loaded. Preserve commands or parameters, observed results and errors. Include a test of the relevant mathematical or physical invariant. |
| Manuscript | Match the exact wording and numbers to the evidence. Distinguish association from causation, idealization from measurement and a proposed experiment from a completed one. |

## Work through exceptions

**Coverage.** A review requests papers A, B, C and D. Four notes cover A, B, B and D. Preserve the distinct evidence for B and recover C. If its full text remains inaccessible, mark C as unread. A paper that could not be read and a paper that was read but gave no answer require different reports.

**Units.** A table lists displacement in millimeters and time in milliseconds. A change of 6 mm over 3 ms gives 2 m/s. A script can produce a smooth curve while converting just one column and moving the result by a factor of 1,000. Verify one raw row independently before accepting the plotted scale. Recheck dependent figures and claims after a correction.

**Convergence.** A solver reports success on one grid. If the claim depends on a peak value, compare that value and its location under refinement using the same boundary conditions and normalization. A small residual on one grid cannot settle mesh sensitivity. If no refinement result is available, state exactly which run was checked.

**Mechanism.** A response changes after the instrument and sample both change. Retain the observation. Check for a control that varies only one factor before attributing the change to the sample. If both explanations remain plausible, say what evidence would distinguish them.

## Return a checkable result

For each consequential claim, give the source ID and locator, observed or computed value, applicable conditions, check performed and remaining limitation. A compact table is useful when many claims share inputs. Preserve contradictory evidence. Send unresolved discrepancies to the lead for [focused repair](execution-management.md#accept-or-repair) and recheck only conclusions affected by a change.
