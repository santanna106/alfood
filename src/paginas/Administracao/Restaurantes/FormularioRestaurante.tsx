import { Box, Button, TextField, Typography } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import IRestaurante from '../../../interfaces/IRestaurante';

function FormularioRestaurante() {

    const [nomeRestaurante, setNomeRestaurante] = useState('');
    const parametros = useParams()

    useEffect(() => {
        if (parametros.id) {
            axios.get<IRestaurante>(`http://localhost:8000/api/v2/restaurantes/${parametros.id}/`)
                .then(resposta => setNomeRestaurante(resposta.data.nome))
        }
    }, [parametros])



    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {

        evento.preventDefault() //impedir o comportamento de recarregar a página

        if (parametros.id) {
            axios.put(`http://localhost:8000/api/v2/restaurantes/${parametros.id}`, {
                nome: nomeRestaurante
            })
                .then(() => {
                    alert('Restaurante atualizado com sucesso!')
                });

        } else {
            axios.post('http://localhost:8000/api/v2/restaurantes/', {
                nome: nomeRestaurante
            })
                .then(() => {
                    alert('Restaurante cadastrado com sucesso!')
                });

        }

    }
    return (
        <Box sx={{display:'flex',flexDirection:"column",alignItems:"center"}}>
            <Box component="form" onSubmit={aoSubmeterForm}>
                <Typography component="h1" variant='h6'>Formulário de Restaurantes</Typography>
                <TextField value={nomeRestaurante}
                    onChange={evento => setNomeRestaurante(evento.target.value)}
                    id="nome"
                    label="Nome do Restaurante"
                    variant='standard'
                    fullWidth
                    required
                />
                <Button sx={{marginTop:1}} type="submit" fullWidth variant='outlined'>Salvar</Button>
            </Box>
        </Box>
    )
}

export default FormularioRestaurante