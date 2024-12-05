export function resolveWikiPromise(prms, promiseState){
    console.log("promise in resolve:", prms);

    return new Promise(function(resolve,reject) {

    if(prms) {
        console.log("promise exists", prms);
        promiseState.promise = prms;
        promiseState.data = null;
        promiseState.error = null;
        prms.then(resolvedACB).catch(rejectedACB)
    }

    function resolvedACB(dt){
        if(promiseState.promise === prms){
            console.log("set data to promise:", dt);
            promiseState.data = dt;
            console.log("promiseState data in resolve:", promiseState.data);
            resolve(dt);
        }
    }

    function rejectedACB(err){
        promiseState.error = err;
        reject(err);
    }

});

}