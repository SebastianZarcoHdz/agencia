function PackageCard(props) {
  return (
    <div className="col-md-4 mb-4">

      <div className="card h-100 shadow">

        <img
          src={props.image}
          className="card-img-top"
          alt={props.title}
        />

        <div className="card-body">

          <h5 className="card-title">
            {props.title}
          </h5>

          <p className="card-text">
            {props.description}
          </p>

          <button className="btn btn-primary">
            Ver más
          </button>

        </div>

      </div>

    </div>
  );
}

export default PackageCard;