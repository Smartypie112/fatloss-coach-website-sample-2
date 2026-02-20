import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Analyser() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    gender: "",
    age: "",
    height: "",
    weight: "",
    activity: "",
    waist: "",
    neck: "",
    hip: "",
  });
  const [wantsFat, setWantsFat] = useState(null);
  const [results, setResults] = useState(null);

  const steps = [
    "gender",
    "age",
    "height",
    "weight",
    "activity",
    "fatChoice",
    "measurements",
  ];

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSelect = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
    nextStep();
  };

  const calculate = () => {
    const { gender, age, height, weight, activity } = data;

    const bmi = weight / ((height / 100) ** 2);
    const bmiCategory =
      bmi < 18.5
        ? "Underweight"
        : bmi < 25
        ? "Normal 💪"
        : bmi < 30
        ? "Overweight ⚠️"
        : "Obese 🚨";

    const bmr =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    const dailyCalories = bmr * activity;

    let bodyFat = null;
    let whr = null;

    if (wantsFat === "yes") {
      const { waist, neck, hip } = data;

      if (gender === "male") {
        bodyFat =
          86.01 * Math.log10(waist - neck) -
          70.041 * Math.log10(height) +
          36.76;
      } else {
        bodyFat =
          163.205 * Math.log10(waist + hip - neck) -
          97.684 * Math.log10(height) -
          78.387;
      }

      whr = waist / height;
    }

    setResults({
      bmi,
      bmiCategory,
      bmr,
      dailyCalories,
      bodyFat,
      whr,
    });
  };

  const renderStep = () => {
    switch (steps[step]) {
      case "gender":
        return (
          <>
            <h2 className="text-3xl font-extrabold mb-10">
              Select Your Gender
            </h2>
            <div className="flex gap-6 justify-center">
              <button
                onClick={() => handleSelect("gender", "female")}
                className="px-10 py-4 rounded-md border border-white/20 hover:border-orange-500 hover:text-orange-500 transition"
              >
                👩 Female
              </button>
              <button
                onClick={() => handleSelect("gender", "male")}
                className="px-10 py-4 rounded-md border border-white/20 hover:border-orange-500 hover:text-orange-500 transition"
              >
                👨 Male
              </button>
            </div>
          </>
        );

      case "age":
      case "height":
      case "weight":
        return (
          <>
            <h2 className="text-3xl font-extrabold mb-10 capitalize">
              Enter Your {steps[step]}
            </h2>

            <input
              type="number"
              value={data[steps[step]]}
              onChange={(e) =>
                setData({ ...data, [steps[step]]: Number(e.target.value) })
              }
              className="w-full max-w-md mx-auto block p-4 bg-black border border-white/20 rounded-md text-center text-lg focus:border-orange-500 focus:outline-none"
            />
          </>
        );

      case "activity":
        const activities = [
          ["Sedentary", 1.2],
          ["Lightly Active", 1.375],
          ["Moderately Active", 1.55],
          ["Very Active", 1.725],
          ["Athlete", 1.9],
        ];

        return (
          <>
            <h2 className="text-3xl font-extrabold mb-10">
              Select Activity Level
            </h2>

            <div className="grid gap-4 max-w-md mx-auto">
              {activities.map(([label, value]) => (
                <button
                  key={label}
                  onClick={() => handleSelect("activity", value)}
                  className="py-4 rounded-md border border-white/20 hover:border-orange-500 hover:text-orange-500 transition"
                >
                  {label}
                </button>
              ))}
            </div>
          </>
        );

      case "fatChoice":
        return (
          <>
            <h2 className="text-3xl font-extrabold mb-10">
              Want Body Fat % Analysis?
            </h2>

            <div className="flex gap-6 justify-center">
              <button
                onClick={() => {
                  setWantsFat("yes");
                  nextStep();
                }}
                className="px-10 py-4 rounded-md border border-white/20 hover:border-orange-500 hover:text-orange-500 transition"
              >
                Yes
              </button>

              <button
                onClick={() => {
                  setWantsFat("no");
                  calculate();
                }}
                className="px-10 py-4 rounded-md border border-white/20 hover:border-orange-500 hover:text-orange-500 transition"
              >
                No
              </button>
            </div>
          </>
        );

      case "measurements":
        return (
          <>
            <h2 className="text-3xl font-extrabold mb-10">
              Enter Measurements (cm)
            </h2>

            <div className="grid gap-4 max-w-md mx-auto">
              <input
                type="number"
                placeholder="Waist"
                onChange={(e) =>
                  setData({ ...data, waist: Number(e.target.value) })
                }
                className="p-4 bg-black border border-white/20 rounded-md text-center focus:border-orange-500 focus:outline-none"
              />

              <input
                type="number"
                placeholder="Neck"
                onChange={(e) =>
                  setData({ ...data, neck: Number(e.target.value) })
                }
                className="p-4 bg-black border border-white/20 rounded-md text-center focus:border-orange-500 focus:outline-none"
              />

              {data.gender === "female" && (
                <input
                  type="number"
                  placeholder="Hip"
                  onChange={(e) =>
                    setData({ ...data, hip: Number(e.target.value) })
                  }
                  className="p-4 bg-black border border-white/20 rounded-md text-center focus:border-orange-500 focus:outline-none"
                />
              )}
            </div>
          </>
        );

      default:
        return null;
    }
  };

  /* ================= RESULTS UI ================= */

  if (results) {
    return (
      <section className="w-full bg-black py-24 px-6 text-white text-center">

        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          YOUR HEALTH SNAPSHOT
        </h2>

        <p className="text-gray-400 mb-16 max-w-xl mx-auto">
          Here’s a breakdown of your metabolism and body metrics.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 hover:border-orange-500/40 transition">
            <h3 className="mb-3 text-lg font-semibold">BMI</h3>
            <p className="text-3xl font-bold text-orange-500">
              {results.bmi.toFixed(2)}
            </p>
            <p className="text-gray-400 mt-2">{results.bmiCategory}</p>
          </div>

          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 hover:border-orange-500/40 transition">
            <h3 className="mb-3 text-lg font-semibold">BMR</h3>
            <p className="text-3xl font-bold text-orange-500">
              {results.bmr.toFixed(0)}
            </p>
            <p className="text-gray-400 mt-2">Calories burned at rest</p>
          </div>

          <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 hover:border-orange-500/40 transition">
            <h3 className="mb-3 text-lg font-semibold">
              Maintenance Calories
            </h3>
            <p className="text-3xl font-bold text-orange-500">
              {results.dailyCalories.toFixed(0)}
            </p>
            <p className="text-gray-400 mt-2">
              Calories to maintain weight
            </p>
          </div>

          {results.bodyFat && (
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 md:col-span-3 hover:border-orange-500/40 transition">
              <h3 className="mb-6 text-lg font-semibold">
                Body Composition
              </h3>

              <div className="flex flex-col md:flex-row justify-center gap-12">
                <div>
                  <p className="text-3xl font-bold text-orange-500">
                    {results.bodyFat.toFixed(2)}%
                  </p>
                  <p className="text-gray-400">Body Fat %</p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-orange-500">
                    {results.whr.toFixed(2)}
                  </p>
                  <p className="text-gray-400">
                    Waist-to-Height Ratio
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-20">
          <Link
            to="/apply"
            className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-10 py-4 rounded-md transition"
          >
            APPLY FOR COACHING
          </Link>
        </div>
      </section>
    );
  }

  /* ================= FORM UI ================= */

  return (
    <section className="w-full bg-black py-24 px-6 text-white text-center min-h-screen">

      <div className="max-w-3xl mx-auto">

        <div className="mb-8 text-sm text-gray-500">
          Step {step + 1} of {steps.length}
        </div>

        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-10">
          {renderStep()}

          {(steps[step] === "age" ||
            steps[step] === "height" ||
            steps[step] === "weight" ||
            steps[step] === "measurements") && (
            <div className="mt-12 flex justify-center gap-4">

              {step > 0 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-3 rounded-md border border-white/20 hover:border-orange-500 transition"
                >
                  Back
                </button>
              )}

              {steps[step] !== "measurements" && (
                <button
                  onClick={nextStep}
                  className="px-8 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-black font-semibold transition"
                >
                  Next
                </button>
              )}

              {steps[step] === "measurements" && (
                <button
                  onClick={calculate}
                  className="px-8 py-3 rounded-md bg-orange-500 hover:bg-orange-600 text-black font-semibold transition"
                >
                  Calculate
                </button>
              )}

            </div>
          )}

        </div>
      </div>
    </section>
  );
}