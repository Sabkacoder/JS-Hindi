// Immediate Invoked Functon Expression

(function chai(){
    // NAMED IIFE
    console.log(`DB Connected`);
})();

( (name) => {
    console.log(`DB Connected two ${name}`);
})("mohit")