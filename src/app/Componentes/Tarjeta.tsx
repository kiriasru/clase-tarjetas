export default function Tarjeta(props:DatosUsuario) {

    return (
        <div className='card-container'>
            <h3>Nombre: {props.nombre}</h3>
            <p>Ocupación: {props.ocupacion}</p>
            <p>País: {props.pais}</p>
        </div>
    )
}