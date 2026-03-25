import { useDispatch } from "react-redux";
import { resetDestination } from "../redux/slice/destinationSlice";

function ResetApp() {
  const dispatch = useDispatch();

  return (
    <div className="text-center">
      <button
        onClick={() => {
          dispatch(resetDestination());
        }}
        className="btn btn-warning"
      >
        Reset App
      </button>
    </div>
  );
}

export default ResetApp;
