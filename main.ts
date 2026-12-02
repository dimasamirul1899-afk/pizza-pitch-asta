// Save the final make.fun pizza pitch: one paragraph under 1000 characters.
// Write the pitch to disk and report its character count.
import {
  mkdirSync,
  writeFileSync,
} from 'node:fs';

const entry = "Meet the Kilo Hero: 1 kg of pizza with a serious protein agenda. Build a chewy Greek-yogurt-and-flour base, spread on tomato sauce, then pile it with juicy chicken breast, lean turkey, cottage cheese and a golden mozzarella finish. Weigh your ingredients for a full kilo after baking: this beast earns its high protein count by making most of that mass protein-rich meat and dairy, with less flour and added fat taking up space. The payoff? Crisp edges, stretchy cheese and huge, satisfying slices that pull their weight after the gym. Bake it for the crew, split it with your training buddy, or save tomorrow's victory slice. Big pizza energy, muscle-friendly ingredients, zero diet guilt. Big tray. Bigger gains.";

mkdirSync(
  '/output',
  { recursive: true },
);

writeFileSync(
  '/output/entry.txt',
  entry,
);

console.log(
  entry.length,
);
