
// ======== GALERÍA DE IMÁGENES ========
function changeImage(imgs) {
    var expandImg = document.getElementById("expandedImg");
    //var imgText = document.getElementById("imgtext");
    expandImg.src = imgs.src;
    //  imgText.textContent = imgs.alt;
    expandImg.parentElement.style.display = "block";
    document.querySelectorAll('.g-image').forEach((element) => {
        element.classList.remove("bordered");
    });
    imgs.parentElement.classList.add("bordered");
}

document.addEventListener('DOMContentLoaded', (event) => {
    changeImage(document.querySelector('.g-container .g-image img'));
});


// ======== TABS ========


function tabChange(pageName, elmnt, color) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tablink");

    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].style.backgroundColor = "";
        tablinks[i].classList.remove('current');

    }
    document.getElementById(pageName).style.display = "block";
    elmnt.classList.add('current');
    // elmnt.style.backgroundColor = color;
}

// Get the element with id="defaultOpen" and click on it
document.getElementById("defaultOpen").click();




// ======= PayPal

const TAX_RATE = 0.21;
const SHIPPING_CENTS = 0;

// Datos ficticios: solo sirven para la demo.
const DEMO_SHIPPING = {
    name: { full_name: 'Cliente de Prueba' },
    address: {
        address_line_1: 'Calle Falsa 123',
        admin_area_2: 'Madrid',
        admin_area_1: 'Madrid',
        postal_code: '28001',
        country_code: 'ES'
    }
};

const quantityInput = document.querySelector('.qt-value');
const unitPriceCents = Math.round(parseFloat(document.getElementById('product-price').textContent) * 100);
const productName = document.querySelector('.product-title').textContent.trim();
const productDescription = document.querySelector('.product-description').textContent.trim();
const productSKU = document.querySelector('.product-sku').textContent.trim();

function getQuantity() {
    return Math.max(1, parseInt(quantityInput.value, 10) || 1);
}

function changeQuantity(step) {
    quantityInput.value = Math.max(1, getQuantity() + step);
}

quantityInput.addEventListener('change', () => {
    quantityInput.value = getQuantity();
});

function toAmount(cents) {
    return { currency_code: 'EUR', value: (cents / 100).toFixed(2) };
}

// PayPal rechaza el pedido si los totales no son la suma exacta de los artículos.
// Por eso se calcula en céntimos y el IVA se redondea por unidad, no sobre el total.
function buildPurchaseUnit() {
    const quantity = getQuantity();
    const unitTaxCents = Math.round(unitPriceCents * TAX_RATE);
    const itemsCents = unitPriceCents * quantity;
    const taxCents = unitTaxCents * quantity;

    return {
        reference_id: 'order_' + Date.now(),
        description: 'Compra en Mobiliaria',
        amount: {
            ...toAmount(itemsCents + taxCents + SHIPPING_CENTS),
            breakdown: {
                item_total: toAmount(itemsCents),
                shipping: toAmount(SHIPPING_CENTS),
                tax_total: toAmount(taxCents)
            }
        },
        items: [{
            name: productName,
            description: productDescription,
            sku: productSKU,
            unit_amount: toAmount(unitPriceCents),
            tax: toAmount(unitTaxCents),
            quantity: String(quantity),
            category: 'PHYSICAL_GOODS'
        }],
        shipping: DEMO_SHIPPING
    };
}

// Abrir el modal  
function openModalTransaction(modalId) {
    document.getElementById(modalId).showModal();
}
// Cerrar el modal 
function closeModalTransaction(modalId) {
    document.getElementById(modalId).close();
    // refresh the page
    location.reload();
}


// Cerrar el modal al hacer clic fuera de él 
const modals = document.querySelectorAll('dialog.modal-container');
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.close();
        }
    });
});

// Renderizar el botón de PayPal y capturar el pago (JavaScript SDK)
if (window.paypal) {
    paypal.Buttons({
        createOrder: (data, actions) => actions.order.create({ purchase_units: [buildPurchaseUnit()] }),
        onApprove: async (data, actions) => {
            await actions.order.capture();
            document.querySelector('#successModal .message').textContent = 'Transacción completada, order ID: ' + data.orderID;
            openModalTransaction('successModal');
        },
        onError: (err) => {
            console.error(err);
            document.querySelector('#errorModal .message').textContent = err.message;
            openModalTransaction('errorModal');
        }
    }).render('#paypal-button-container');
} else {
    document.getElementById('paypal-button-container').textContent = 'PayPal no está disponible. Revisa el client-id del SDK.';
}


