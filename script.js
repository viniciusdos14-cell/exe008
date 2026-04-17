const form = document.getElementById('orderForm');

form.addEventListener('submit', (ev) => {
   ev.preventDefault();

   const name = document.querySelector('input[name="name"]');
   const address = document.querySelector('input[name="address"]').value;
   const breadtype = document.querySelector('select[name="breadtype"]').value;
   const main = document.querySelector('input[name="main"]:checked').value;
   const observations = document.querySelector('textarea[name="observations"]').value;

   let salad = "";
   document.querySelectorAll('input[name="salad"]:checked')?.forEach(function(item){
      salad += item.value + "\n"
   });

   console.log({
    name,
    address,
    breadtype,
    main,
    salad,
    observations

   })

   alert(
    "Pedido realizado!" +
    "\nNome do cliente: " + name +
    "\nEndereço de entrega: " + address +
    "\nTipo de Pão: " + breadtype +
    "\nRecheio: \n - " + main + "\n" + salad +
    "Observações: " + observations
   )
 })
