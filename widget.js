(function() {
  let chatBtn = document.createElement("button");
  chatBtn.innerText = "💬 Chat with us";
  chatBtn.style.position = "fixed";
  chatBtn.style.bottom = "20px";
  chatBtn.style.right = "20px";
  chatBtn.style.padding = "12px 16px";
  chatBtn.style.background = "#222";
  chatBtn.style.color = "#fff";
  chatBtn.style.border = "none";
  chatBtn.style.borderRadius = "8px";
  chatBtn.style.cursor = "pointer";
  chatBtn.style.zIndex = "9999";

  let iframe = document.createElement("iframe");
  iframe.src = "http://YOUR_SERVER_IP:7860";
  iframe.style.position = "fixed";
  iframe.style.bottom = "70px";
  iframe.style.right = "20px";
  iframe.style.width = "400px";
  iframe.style.height = "600px";
  iframe.style.border = "none";
  iframe.style.borderRadius = "12px";
  iframe.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
  iframe.style.display = "none";
  iframe.style.zIndex = "9998";

  chatBtn.onclick = () => {
    iframe.style.display = iframe.style.display === "none" ? "block" : "none";
  };

  document.body.appendChild(chatBtn);
  document.body.appendChild(iframe);
})();
