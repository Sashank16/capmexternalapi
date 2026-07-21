const cds = require('@sap/cds');
module.exports = cds.service.impl(async function () {
    this.on('READ', 'Products', async (req) => {
        try {
            const service = await cds.connect.to('Northwind');
            let result = await service.tx(req).run(req.query);
            return result;
        } catch (error) {
            console.error('Error fetching products:', error);
            req.reject(500, 'Internal Server Error');
        }});
    });