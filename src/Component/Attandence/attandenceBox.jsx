import { FaCircle } from "react-icons/fa";

const AttandenceBox = ({
  circle,
  innerCircle,
  boxColor,
  bdColor,
  text,
  number,
  numberColor,
}) => {
  return (
    <div
      className="h-24 rounded-xl flex justify-between items-center p-8"
      style={{
        backgroundColor: boxColor,
        border: `1px solid ${bdColor}`,
      }}
    >
      <div>
        <p className="mb-2" style={{ color: circle }}>
          {text}
        </p>
        <p style={{ color: numberColor }}>{number} employees</p>
      </div>
      <div>
        <div style={{ position: "relative", width: 30, height: 30 }}>
          <FaCircle size={40} color={circle} />
          <div
            style={{
              position: "absolute",
              top: 12.5,
              left: 12.5,
              width: 15,
              height: 15,
              borderRadius: "50%",
              background: `linear-gradient(145deg, ${innerCircle}, white)`,
              boxShadow: `inset 0 2px 5px rgba(0,0,0,0.1)`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default AttandenceBox;
