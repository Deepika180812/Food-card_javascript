const btncart=document.querySelector('#cart-icon');
const cart=document.querySelector('.cart');
const btnclose=document.querySelector('.cart-close');

btncart.addEventListener('click',()=>{
    cart.classList.add('cart-active');
});

btnclose.addEventListener('click',()=>{
    cart.classList.remove('cart-active');
});
document.addEventListener('DOMContentLoaded',loadfood);
  function loadfood(){
    loadcontent();
  }
  function loadcontent(){
    let btnremove=document.querySelectorAll('.cart-remove')
    btnremove.forEach((btn)=>{
        btn.addEventListener('click',removeitem);
    });


    let qtyElements=document.querySelectorAll('.cart-quantity')
    qtyElements.forEach((input)=>{
        input.addEventListener('change',changeqty);
    });
    
    let cartbtns=document.querySelectorAll('.add-cart');
    cartbtns.forEach((btn)=>{
        btn.addEventListener('click',addcart);
    });
    updatetotal();

  }
  function removeitem(){
    if(confirm('Are your sure to remove')){
    let title=this.parentElement.querySelector('.cart-food-title');
    itemlist=itemlist.filter(el=>el.title!=title);
    this.parentElement.remove();
    loadcontent();
    }
    
  }
  function changeqty(){
    if(isNaN(this.value)||this.value<1){
        this.value=1;
    }
    loadcontent();
}
let itemlist=[]

function addcart(){
    let food=this.parentElement;
    let title=food.querySelector('.food-title').
    innerHTML;
    let price=food.querySelector('.food-price').
    innerHTML;
    let imgsrc=food.querySelector('.food-img').src;
    
    let newproduct={title,price,imgsrc}

    if(itemlist.find((el)=>el.title==newproduct.title))
    {
      alert("product already added in cart");
      return;
    }else{
      itemlist.push(newproduct);
    }



    let newproductElement = createcartproduct(title,price,imgsrc);
    let element=document.createElement('div');
    element.innerHTML=newproductElement;
    let cartbasket=document.querySelector('.cart-content');
    cartbasket.append(element);
    loadcontent();





}
function createcartproduct(title,price,imgsrc){
    return `
    <div class="cart-box">
                    <img src="${imgsrc}" class="cart-img">
                     <div class="detail-box">
                        <div class="cart-food-title">${title}</div>
                        <div class="price-box">
                          <div class="cart-price">${price}</div>
                          <div class="cart-amt">${price}</div>
                        </div>
                        <input type="number" value="1" class="cart-quantity">
                     </div>
                     <div class="cart-remove">
                    <i class="fa-solid fa-trash"></i>
                     </div>

                    </div>

                </div>          
    `;
}
function updatetotal()
{
   const cartitem=document.querySelectorAll('.cart-box');
    const totalvalue=document.querySelector('.total-price');


    let total=0;
    cartitem.forEach(product=>{
      let priceElement=product.querySelector('.cart-price');
      let price=(priceElement.innerHTML.replace("Rs.",""));
      let qty=product.querySelector('.cart-quantity').value;
      total+=(price*qty);
      product.querySelector('.cart-amt').innerText="Rs."+price*qty;
    });

    totalvalue.innerHTML='Rs.'+total;








    const cartcount=document.querySelector('.cart-count');
    let count=itemlist.length;
    cartcount.innerHTML=count;


    if(count==0){
      cartcount.style.display='none';
    }else{
      cartcount.style.display='block';
    }
}