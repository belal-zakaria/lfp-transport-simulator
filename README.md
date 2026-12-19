# Lithium transport in LiFePO₄

An interactive Solid State Chemistry model of lithium accessibility in olivine lithium iron phosphate. Explore how Fe atoms occupying Li sites obstruct [010] channels and how a temperature-dependent bypass can change the fraction of lithium that reaches a particle surface.

**Run locally** · Download [index.html](index.html) and open it in a desktop browser. All structure data, graphics and calculations are embedded. No installation or internet connection is required.

## Try the model

1. In **Explore the crystal**, compare direct and bypass paths. Switch to the 2D channel view to locate blocking Fe atoms. Play multiple ions to see different starting positions.
2. In **Test the model**, select **Change the material**. Compare A with B to isolate antisite occupancy, then A with C to isolate channel length.
3. Choose **Cool the particle** and compare the baseline at 25 °C and 15 °C over 720 seconds. Open **Model details** for assumptions, equations, sources and built-in checks.

## Why blocked channels can still release lithium

For the baseline, only 0.022% of channels are completely clear. Yet 23.72% of lithium is directly accessible because ions between the nearest blocker and either open end can still leave. These percentages have different denominators, channels and lithium respectively.

| Case | Fe on Li sites | Channel length | Directly accessible lithium |
|---|---:|---:|---:|
| A · Baseline | 1.67% | 150 nm | 23.7% |
| B · Fewer antisites | 0.67% | 150 nm | 54.0% |
| C · Shorter channels | 1.67% | 100 nm | 35.1% |
| D · Combined changes | 0.67% | 100 nm | 69.1% |

![Calculated accessibility for case A over 720 seconds at 15 and 25 degrees Celsius](accessibility.png)

At the end of the 720 s reference window for a 5 C charge, the model estimates 52.52% accessibility at 25 °C and 34.76% at 15 °C. These are model outputs. The animation illustrates possible routes and does not resolve atomistic trajectories. The model omits full-cell voltage, electrolyte transport and many other limits on measured capacity.

## Calculation

For channel length $L$ in nm, use $N=L/0.300$ sites and Fe occupancy $f$ as a fraction. The model assumes independent blockers and two exposed ends.

$$P_{open}=(1-f)^N,\qquad \lambda=-N\ln(1-f)$$

$$\phi=\frac{2-(2+\lambda)e^{-\lambda}}{\lambda},\qquad \phi_t=\min(1,\phi+2\Gamma(T)t/N)$$

At zero occupancy the model sets $\phi=1$. The bypass term uses a 0.10 s⁻¹ reference rate at 298.15 K and an assumed 0.71 eV barrier. The fixed-window result above is separate from the alternative charging-time model in the details panel.

## Reproduce the baseline

With Node.js installed, run `node check.cjs` to execute the simulator’s 12 numerical and structural checks. Run `node check.cjs --csv` to regenerate [baseline.csv](baseline.csv) directly from the embedded model. The two percentage columns contain the data plotted above. These checks cover model consistency, not experimental validation.

## Authorship and academic context

- **Model and simulator.** I developed the lithium accessibility model and this interactive simulator independently, with AI assistance, as part of a Solid State Chemistry project at Warsaw University of Technology, using published literature as the foundation. The model covers Fe-on-Li antisite defects and channel blocking, a thermally activated bypass mechanism and temperature-dependent lithium accessibility.
- **Academic context.** The model and simulator were developed within a five-person Solid State Chemistry project in the Erasmus Mundus i-MESC programme at Warsaw University of Technology, November–December 2026. I was responsible for Sections 3 and 4, on transport mechanisms and quantitative analysis. Design cases B to D use the group's materials design comparison.

The group report, presentation, workbook and other team members' materials are not distributed here.

## AI assistance

I developed the model and simulator with the help of an AI assistant. Model parameters come from the cited literature, and the built-in checks in check.cjs verify the calculations. I am responsible for the content and for any errors.

## Sources

The model draws on [Xiao et al.](https://doi.org/10.1021/acsomega.4c08870), [Liu et al.](https://doi.org/10.1021/acs.jpcc.7b02819), [Dathar et al.](https://doi.org/10.1021/cm201604g) and [Luo et al.](https://doi.org/10.1002/adma.202405956). Crystal coordinates derive from MAGNDATA entry 0.95 and [Rousse et al.](https://doi.org/10.1021/cm0300462).
