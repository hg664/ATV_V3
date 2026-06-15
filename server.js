import fastify from 'fastify'
import { userInfo } from 'node:os'
import { Pool } from 'pg'

const servidor = fastify()
const sql = new Pool ({
    user:'HIGOR',
    password:'12345',
    port: 5432,
    host: 'localhost',
    database: 'reunioes'
})
servidor.get('/usuarios', async(request, reply) => {
    const usuarios = await sql.query('select * from usuarios order by select by id asc')
    return usuarios.rows
})
servidor.get('/reunioes', async(request, reply) => {
    const dataInicio = request.query.dataInicio
    console.log(dataInicio);
    
    const reunioes = await sql.query('select * from vw_reunioes')
    return reunioes.rows
})
servidor.listen({
    port:3000
})