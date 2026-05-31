let records =
JSON.parse(localStorage.getItem("records")) || [];

let editingIndex = -1;

initYears();
render();

function initYears(){

    const yearSelect =
        document.getElementById("year");

    for(let y = 2024; y <= 2040; y++){

        yearSelect.innerHTML +=
            `<option value="${y}">
                ${y}
             </option>`;
    }

    yearSelect.value =
        new Date().getFullYear();
}

function saveRecord(){

    const year =
        document.getElementById("year").value;

    const month =
        document.getElementById("month").value;

    const money =
        Number(document.getElementById("money").value || 0);

    const gold =
        Number(document.getElementById("gold").value || 0);

    const period =
        `${year}-${month}`;

    if(editingIndex === -1){

        const existed =
            records.find(r => r.period === period);

        if(existed){

            alert("Tháng này đã tồn tại.");
            return;
        }

        records.push({
            period,
            money,
            gold
        });

    }else{

        records[editingIndex] = {
            period,
            money,
            gold
        };

        editingIndex = -1;
    }

    saveData();
    clearForm();
    render();
}

function editRecord(index){

    const r = records[index];

    const arr = r.period.split("-");

    document.getElementById("year").value =
        arr[0];

    document.getElementById("month").value =
        arr[1];

    document.getElementById("money").value =
        r.money;

    document.getElementById("gold").value =
        r.gold;

    editingIndex = index;
}

function deleteRecord(index){

    if(confirm("Xóa bản ghi này?")){

        records.splice(index,1);

        saveData();
        render();
    }
}

function saveData(){

    localStorage.setItem(
        "records",
        JSON.stringify(records)
    );
}

function clearForm(){

    document.getElementById("money").value = "";
    document.getElementById("gold").value = "";
}

function render(){

    records.sort((a,b)=>
        a.period.localeCompare(b.period)
    );

    let html = "";

    let totalMoney = 0;
    let totalGold = 0;

    records.forEach((r,index)=>{

        totalMoney += r.money;
        totalGold += r.gold;

        html += `
        <tr>
            <td>${r.period}</td>
            <td>${r.money.toLocaleString()}</td>
            <td>${r.gold}</td>

            <td>
                <button
                    class="action-btn"
                    onclick="editRecord(${index})">
                    Sửa
                </button>
            </td>

            <td>
                <button
                    class="action-btn"
                    onclick="deleteRecord(${index})">
                    Xóa
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("tableBody")
        .innerHTML = html;

    document.getElementById("totalMoney")
        .innerText =
        totalMoney.toLocaleString();

    document.getElementById("totalGold")
        .innerText =
        totalGold.toFixed(2);
}