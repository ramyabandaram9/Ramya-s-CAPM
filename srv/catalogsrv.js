const cds = require('@sap/cds');
const { useInsertionEffect } = require('react');
const {Books} = cds.entities;

module.exports = srv => {
    const db =cds.db;
    //READ
    // srv.on('READ','BooksSet',async(req,resp)=>{
    //     results =[];

    //     results=await db.run([
    //         SELECT.from(Books).where({ID:req.data.ID})
    //     ]);

    //   return results;
    // })

    //CREATE

    // srv.on('CREATE','BooksSet',async(req,resp)=>{
    //     results =[];

    //     results = await db.run([
    //         INSERT.into(Books).entities(req.data)
    //     ])
    //     .then((resolve,reject)=>{
    //         if(resolve)
    //             return req.data;
    //         else
    //             return req.error(400,'Failed to create...');
                
    //     })
    //     .catch(err=>{
    //         req.error(500,'Server down,try again'+err.toString());
    //     })
    //     return results;
    // })

    /*UPDATE */

    srv.on('UPDATE','BooksSet',async(req,resp)=>{
        results =[];

        results = await db.run([
            UPDATE(Books).set(req.data).where({ID:req.data.ID})
        ])
        .then((resolve,reject)=>{
            if(resolve)
                return req.data;
            else
                return req.error(400,'Failed to update...');
                
        })
        .catch(err=>{
            req.error(500,'Server down,try again'+err.toString());
        })
        return results;
    })

    /* DELETE */

    srv.on('DELETE','BooksSet',async req=>{
        results = [];

        return results = await db.run([
            DELETE.from(Books).where(req.data.ID)
        ])
    })

}