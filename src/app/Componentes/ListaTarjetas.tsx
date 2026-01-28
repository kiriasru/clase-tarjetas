'use client'

import React, { useState, useEffect } from 'react'
import Tarjeta from './Tarjeta';

export default function ListaTarjetas() {

    const [listaUsuarios, setListaUsuarios] = useState<Array<DatosUsuario>>([]);

    useEffect(() => {
        const usuarios:DatosUsuario[] = [
            { nombre: 'Alexa', ocupacion: 'Desarrolladora fullstack', pais: 'Honduras' },
            { nombre: 'Gabriel', ocupacion: 'Desarrolladora backend', pais: 'El Salvador' },
            { nombre: 'Jonathan', ocupacion: 'Desarrolladora frontend', pais: 'Guatemala' },
            { nombre: 'Fabiana', ocupacion: 'Analista de datos', pais: 'Costa Rica' },
            { nombre: 'Elmer', ocupacion: 'DevOps', pais: 'Nicaragua' }
        ];

        setListaUsuarios(usuarios);
    }, [])

    return (
        <div className='card-list-container'>
            {listaUsuarios.map((usuario, index) => (
                <Tarjeta
                    key={index} 
                    nombre={usuario.nombre} 
                    ocupacion={usuario.ocupacion} 
                    pais={usuario.pais} 
                />
            ))}
        </div>
    )
}