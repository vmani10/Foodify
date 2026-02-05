document.addEventListener("DOMContentLoaded", () => {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  const ordersDiv = document.getElementById("orders");

  if (orders.length === 0) {
    ordersDiv.innerHTML = "<p class='text-center'>No orders yet 📦</p>";
    return;
  }

  function renderOrders() {
    ordersDiv.innerHTML = "";

    orders.forEach((order, index) => {
      let itemsHTML = "";

      order.items.forEach(item => {
        itemsHTML += `<li>${item.name} - ₹${item.price}</li>`;
      });

      ordersDiv.innerHTML += `
        <div class="card mb-4">
          <div class="card-body">
            <h5>Order ID: ${order.id}</h5>
            <p><b>Date:</b> ${order.date}</p>
            <p><b>Payment:</b> ${order.payment}</p>
            <p><b>Status:</b> ${order.status}</p>
            <ul>${itemsHTML}</ul>

            ${
              order.status === "Ordered"
                ? `<button class="btn btn-danger btn-sm"
                     onclick="cancelOrder(${index})">
                     Cancel Order
                   </button>`
                : `<p class="text-danger"><b>Cancelled:</b> ${order.reason}</p>`
            }
          </div>
        </div>
      `;
    });
  }

  window.cancelOrder = function (index) {
    const reason = prompt("Reason for cancellation?");
    if (!reason) return;

    orders[index].status = "Cancelled";
    orders[index].reason = reason;

    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
  };

  renderOrders();
});
