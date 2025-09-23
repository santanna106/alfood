import { Box, Button, Container, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import http from '../../../http';
import IPrato from '../../../interfaces/IPrato';
import ITag from '../../../interfaces/Itag';
import IRestaurante from '../../../interfaces/IRestaurante';

function FormularioPrato() {

    const [nomePrato, setNomePrato] = useState('');
    const [descricao, setDescricao] = useState('');
    const [tags, setTags] = useState<ITag[]>([]);
    const [tag, setTag] = useState<string>('');
    const [restaurantes,setRestaurantes] = useState<IRestaurante[]>([]);
    const [restaurante,setRestaurante] = useState<string>('');
     const [imagem,setImagem] = useState<File | null>(null);
    const parametros = useParams()

    useEffect(() => {
        http.get<{tags:ITag[]}>('tags/')
        .then(resposta => setTags(resposta.data.tags))

        http.get<IRestaurante[]>('restaurantes/')
        .then(resposta => setRestaurantes(resposta.data))
    },[])

    const selecionarArquivo = (evento:React.ChangeEvent<HTMLInputElement>) => {
        if(evento.target.files?.length){
            setImagem(evento.target.files[0])
        } else {
            setImagem(null);
        }
    }

    useEffect(() => {
        if (parametros.id) {
            axios.get<IPrato>(`pratos/${parametros.id}/`)
                .then(resposta => setNomePrato(resposta.data.nome))
        }
    }, [parametros])



    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {

        evento.preventDefault() //impedir o comportamento de recarregar a página
        const formData = new FormData();

        formData.append('nome',nomePrato);
        formData.append('descricao',descricao);
        formData.append('tag',tag);

        formData.append('restaurante',restaurante);

        if(imagem){
            formData.append('imagem',imagem)
        }

        http.request({
            url:'pratos/',
            method:'POST',
            headers: {
                'Content-Type':'multipart/form-data'
            },
            data:formData
        }).then(() =>{ 
            setNomePrato('')
            setDescricao('')
            setTag('')
            alert('prato cadastrado com sucesso!')
        })
        .catch(erro => console.log(erro))



        
    }
    return (
        <>
            <Box>
                <Container maxWidth="lg" sx={{ mt: 1 }}>
                    <Paper sx={{p:2}}>

                        <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "center" ,flexGrow:1 }}>
                            <Box component="form" onSubmit={aoSubmeterForm} sx={{width:'100%'}}>
                                <Typography component="h1" variant='h6'>Formulário de Pratos</Typography>
                                <TextField value={nomePrato}
                                    onChange={evento => setNomePrato(evento.target.value)}
                                    id="nome"
                                    label="Nome do Restaurante"
                                    variant='standard'
                                    fullWidth
                                    required
                                    margin='dense'
                                />
                                <TextField value={descricao}
                                    onChange={evento => setDescricao(evento.target.value)}
                                    id="descricao"
                                    label="Descrição"
                                    variant='standard'
                                    fullWidth
                                    required
                                    margin='dense'
                                />

                                <FormControl margin='dense' fullWidth>
                                    <InputLabel id="select-tag">Tag</InputLabel>
                                    <Select labelId='select-tag' value={tag} onChange={evento => setTag(evento.target.value)}>
                                        {tags.map(tag => <MenuItem key={tag.id} value={tag.value } >
                                                {tag.value}
                                            </MenuItem>
                                        )}
                                    </Select>

                                </FormControl>

                                  <FormControl margin='dense' fullWidth>
                                    <InputLabel id="select-restaurante">Restaurante</InputLabel>
                                    <Select labelId='select-restaurante' value={restaurante} onChange={evento => setRestaurante(evento.target.value)}>
                                        {restaurantes.map(restaurante => <MenuItem key={restaurante.id} value={restaurante.id} >
                                                {restaurante.nome}
                                            </MenuItem>
                                        )}
                                    </Select>

                                </FormControl>

                                <input type='file' onChange={selecionarArquivo} />

                                <Button sx={{ marginTop: 1 }} type="submit" fullWidth variant='outlined'>Salvar</Button>
                            </Box>
                        </Box>

                    </Paper>
                </Container>
            </Box>

        </>

    )
}

export default FormularioPrato