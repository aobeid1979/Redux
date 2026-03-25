import { useSelector, useDispatch } from "react-redux";
import { destinationClicked } from "../redux/slice/destinationSlice";

function DestinationList() {
  const destinations = useSelector(
    (state) => state.destinationStore.destination ?? [],
  );
  const dispatch = useDispatch();

  return destinations.map((destination) => {
    return (
      <div className="text-center row" key={destination.id}>
        <div className="col-8 pt-2">
          <h5 className="text-primary">{destination.name}</h5>
        </div>
        <div className="col-4">
          <button
            className="btn btn-success form-control m-1"
            onClick={() => dispatch(destinationClicked(destination))}
          >
            Details
          </button>
        </div>
      </div>
    );
  });
}

export default DestinationList;
