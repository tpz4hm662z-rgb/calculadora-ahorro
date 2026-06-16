let grafico = null;

function calcularAhorro() {

    let ahorro = Number(document.getElementById("ahorroMensual").value);

    if (ahorro <= 0) {
        document.getElementById("resultado").innerHTML =
            "Por favor, introduce una cantidad mayor que 0.";
        return;
    }

    let porcentaje = Number(document.getElementById("interesAnual").value);

    let interesAnual = porcentaje / 100;
    let interesMensual = interesAnual / 12;

    let unAno = calcularInteresCompuesto(ahorro, interesMensual, 12);
    let cincoAnos = calcularInteresCompuesto(ahorro, interesMensual, 60);
    let diezAnos = calcularInteresCompuesto(ahorro, interesMensual, 120);
    let veinteAnos = calcularInteresCompuesto(ahorro, interesMensual, 240);
    let treintaAnos = calcularInteresCompuesto(ahorro, interesMensual, 360);

    let aportado1 = ahorro * 12;
    let aportado5 = ahorro * 60;
    let aportado10 = ahorro * 120;
    let aportado20 = ahorro * 240;
    let aportado30 = ahorro * 360;

    let beneficio1 = unAno - aportado1;
    let beneficio5 = cincoAnos - aportado5;
    let beneficio10 = diezAnos - aportado10;
    let beneficio20 = veinteAnos - aportado20;
    let beneficio30 = treintaAnos - aportado30;

    document.getElementById("resultado").innerHTML =
        "<h2>Resultado con " + porcentaje + "% anual</h2>" +
        crearTarjeta("1 Año", aportado1, beneficio1, unAno) +
        crearTarjeta("5 Años", aportado5, beneficio5, cincoAnos) +
        crearTarjeta("10 Años", aportado10, beneficio10, diezAnos) +
        crearTarjeta("20 Años", aportado20, beneficio20, veinteAnos) +
        crearTarjeta("30 Años", aportado30, beneficio30, treintaAnos);

    crearGrafico([unAno, cincoAnos, diezAnos, veinteAnos, treintaAnos]);
}

function calcularInteresCompuesto(ahorroMensual, interesMensual, meses) {
    let total = 0;

    for (let i = 1; i <= meses; i++) {
        total = total + ahorroMensual;
        total = total * (1 + interesMensual);
    }

    return total;
}

function crearTarjeta(titulo, aportado, beneficio, total) {
    return `
        <div class="tarjeta">
            <h3>${titulo}</h3>
            <p>Aportado: <strong>${formatoEuro(aportado)}</strong></p>
            <p>Beneficio: <strong class="beneficio">${formatoEuro(beneficio)}</strong></p>
            <p>Total: <strong class="total">${formatoEuro(total)}</strong></p>
            
            
        </div>
    `;
}

function formatoEuro(numero) {
    return numero.toLocaleString("es-ES", {
        style: "currency",
        currency: "EUR"
    });
}

function crearGrafico(datos) {
    let canvas = document.getElementById("graficoAhorro");

    if (grafico !== null) {
        grafico.destroy();
    }

    grafico = new Chart(canvas, {
        type: "line",
        data: {
            labels: ["1 año", "5 años", "10 años", "20 años", "30 años"],
            datasets: [{
                label: "Crecimiento del ahorro",
                data: datos,
                borderWidth: 3,
                tension: 0.3
            }]
        }
    });
}