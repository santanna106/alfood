import { AppBar, Box, Button, Container, Link, Paper, TextField, Toolbar, Typography } from '@mui/material';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import http from '../../../http';
import IRestaurante from '../../../interfaces/IRestaurante';
import { Link as RouterLink } from 'react-router-dom';

function FormularioRestaurante() {

    const [nomeRestaurante, setNomeRestaurante] = useState('');
    const parametros = useParams()

    useEffect(() => {
        if (parametros.id) {
            axios.get<IRestaurante>(`restaurantes/${parametros.id}/`)
                .then(resposta => setNomeRestaurante(resposta.data.nome))
        }
    }, [parametros])



    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {

        evento.preventDefault() //impedir o comportamento de recarregar a página

        if (parametros.id) {
            http.put(`restaurantes/${parametros.id}`, {
                nome: nomeRestaurante
            })
                .then(() => {
                    alert('Restaurante atualizado com sucesso!')
                });

        } else {
            http.post('restaurantes/', {
                nome: nomeRestaurante
            })
                .then(() => {
                    alert('Restaurante cadastrado com sucesso!')
                });

        }

    }
    return (
        <>
            <Box>
                <Container maxWidth="lg" sx={{ mt: 1 }}>
                    <Paper sx={{p:2}}>

                        <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "center" ,flexGrow:1 }}>
                            <Box component="form" onSubmit={aoSubmeterForm} sx={{width:'100%'}}>
                                <Typography component="h1" variant='h6'>Formulário de Restaurantes</Typography>
                                <TextField value={nomeRestaurante}
                                    onChange={evento => setNomeRestaurante(evento.target.value)}
                                    id="nome"
                                    label="Nome do Restaurante"
                                    variant='standard'
                                    fullWidth
                                    required
                                />
                                <Button sx={{ marginTop: 1 }} type="submit" fullWidth variant='outlined'>Salvar</Button>
                            </Box>
                        </Box>

                    </Paper>
                </Container>
            </Box>

        </>

    )
}

export default FormularioRestaurante