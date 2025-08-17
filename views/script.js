async function getServices(params) {
    let result = await fetch('/services');
    let data = await result.json();
    data.forEach(service => {
      displayRow(service);
    });
}

function displayRow(service){
  let row  = document.createElement('tr');
  row.innerHTML = `
  <td>${service.sname}</td>
  <td>${service.sdesc}</td>
  <td>${service.sprice}</td>
  <td><button class="btn btn-danger" onclick="deleteService(event,${service.sid})">Delete</button></td>
  <td><button class="btn btn-primary" onclick="window.location.href='/update.html?sid=${service.sid}'">Update</button></td>
  `
  let tbody = document.getElementById('tbody');
  tbody.appendChild(row);
}

getServices();


async function addService(e){
    e.preventDefault();
    let sname = document.getElementById('sname').value;
    let sdesc = document.getElementById('sdesc').value;
    let sprice = document.getElementById('sprice').value;
    let result = await fetch('/services',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({sname,sdesc,sprice})
    })
    let data = await result.json();
    if(data.message){
        alert(data.message);
        displayRow(data.data);
        sname.value="";
        sdesc.value="";
        sprice.value="";
    }
}

deleteService = async (e,id) => {
    let result = await fetch(`/services/${id}`,{
        method:"DELETE"
    })
    let data = await result.json();
    if(data.message){
        alert(data.message);
        e.target.parentElement.parentElement.remove();
    }
}