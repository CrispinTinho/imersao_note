import fastify from 'fastify' ;

const servidor = fastify();

servidor.get('/usuarios', () => {
    return 'Ola mundo!'
}) 


servidor.post('/usuarios', (request, reply) => {
    return 'Ola mundo!'
}) 

servidor.listen({
    port:3000
})