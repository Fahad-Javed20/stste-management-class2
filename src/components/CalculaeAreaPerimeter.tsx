import { useState } from "react";

interface CalculaeAreaPerimeterProps {
  length: number;
  width: number;
}

const CalculaeAreaPerimeter = ({
  length,
  width,
}: CalculaeAreaPerimeterProps) => {
  const [Length, setLength] = useState<number>(length);
  const [Width, setWidth] = useState<number>(width);
  const [Answer, setAnswer] = useState<number>(0);

  const calculateArea = (length: number, width: number): void => {
    setAnswer(length * width);
  };

  const calcultePerimemter = (length: number, width: number): void => {
    setAnswer(2 * (length + width));
  };

  return (
    <div className="flex justify-center">
      <div className="flex flex-col w-56 gap-2 ">
        <p>Result is: {Answer} </p>

        <input
          onChange={(e) => {
            setLength(Number(e.target.value));
          }}
          className="border mt-3"
          type="number"
          placeholder="Enter Length"
          value={Length}
        />
        <input
          onChange={(e) => {
            setWidth(Number(e.target.value));
          }}
          className="border"
          type="number"
          placeholder="Enter width"
          value={Width}
        />
        <button
          onClick={() => {
            calculateArea(Length, Width);
          }}
          className="mt-3 bg-green-800 text-white px-3 py-1 rounded font-bold"
        >
          Calculate Area
        </button>
        <button
          onClick={() => {
            calcultePerimemter(Length, Width);
          }}
          className="mt-3 bg-green-800 text-white px-3 py-1 rounded font-bold"
        >
          Calculate Perimeter
        </button>
      </div>
    </div>
  );
};

export default CalculaeAreaPerimeter;
