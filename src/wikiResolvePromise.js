export function resolveWikiPromise(prms, promiseState){

    return new Promise(function(resolve,reject) {

    if(prms) {
        promiseState.promise = prms;
        promiseState.data = null;
        promiseState.error = null;
        prms.then(resolvedACB).catch(rejectedACB)
    }

    function resolvedACB(dt){
        if(promiseState.promise === prms){
            promiseState.data = dt;
            resolve(dt);
        }
    }

    function rejectedACB(err){
        promiseState.error = err;
        reject(err);
    }

});

}