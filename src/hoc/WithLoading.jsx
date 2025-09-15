import Spinner from "react-bootstrap/Spinner";

export const WithLoading = (Component) => {
  function ComponentWithLoading(props) {
    if (props.items.length < 1) {
      return (
        <div className="loading-container">
          <Spinner animation="border" role="status" variant="success">
            <span className="visually-hidden">Cargando...</span>
          </Spinner>
        </div>
      );
    }
    return <Component {...props} />;
  }
  return ComponentWithLoading;
};
