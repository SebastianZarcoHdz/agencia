import PackageCard from "./PackageCard";

function Packages() {
  return (

    <section className="container py-5">

      <h2 className="text-center mb-5">
        Paquetes Destacados
      </h2>

      <div className="row">

        <PackageCard
          title="Disney World"
          description="Disfruta Orlando y todos los parques."
          image="https://picsum.photos/400/300"
        />

        <PackageCard
          title="Disneyland"
          description="Conoce la magia en California."
          image="https://picsum.photos/401/300"
        />

        <PackageCard
          title="Disney Cruise"
          description="Cruceros mágicos para toda la familia."
          image="https://picsum.photos/402/300"
        />

      </div>

    </section>

  );
}

export default Packages;