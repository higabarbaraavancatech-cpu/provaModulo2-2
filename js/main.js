import { db } from "./firebase-config.js";
import {
    collection,
    addDoc,
    onSnapshot,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// 1. Seleção dos elementos do DOM
const form = document.querySelector("#transaction-form");
const list = document.querySelector("#transactions-list");
const totalEntradasEl = document.querySelector("#total-entradas");
const totalSaidasEl = document.querySelector("#total-saidas");
const saldoFinalEl = document.querySelector("#saldo-final");

// Referência da coleção no Firestore
const transactionsRef = collection(db, "transactions");

/**
 * Calcula o saldo total acumulando entradas e saídas.
 * Explicação Jr: O método reduce acumula valores em um único objeto final { entradas, saidas }.
 */
const calcularResumo = (transacoes) => {
    // Desestruturamos 'valor' e 'tipo' de cada transação direto no parâmetro do reduce
    const { entradas, saidas } = transacoes.reduce(
        (acc, { valor, tipo }) => {
            if (tipo === "receita") {
                acc.entradas += valor;
            } else if (tipo === "despesa") {
                acc.saidas += valor;
            }
            return acc;
        },
        { entradas: 0, saidas: 0 } // Valor inicial do acumulador
    );

    const saldoFinal = entradas - saidas;

    // Atualização da Interface
    totalEntradasEl.textContent = `R$ ${entradas.toFixed(2)}`;
    totalSaidasEl.textContent = `R$ ${saidas.toFixed(2)}`;
    saldoFinalEl.textContent = `R$ ${saldoFinal.toFixed(2)}`;
};

/**
 * Salva uma nova transação no banco de dados Firestore.
 */
const salvarTransacao = async (event) => {
    event.preventDefault();

    // Captura dos valores do formulário
    const nome = document.querySelector("#desc").value;
    const valor = parseFloat(document.querySelector("#amount").value);
    const tipo = document.querySelector("#type").value;

    try {
        await addDoc(transactionsRef, {
            nome,
            valor,
            tipo,
            criadoEm: serverTimestamp()
        });

        form.reset();
    } catch (error) {
        console.error("Erro ao salvar no Firestore:", error);
    }
};

/**
 * Escuta em tempo real o Firestore e atualiza a interface.
 */
const escutarTransacoes = () => {
    onSnapshot(transactionsRef, (snapshot) => {
        list.innerHTML = "";
        const transacoes = [];

        snapshot.forEach((doc) => {
            // Desestruturação dos dados do documento Firestore
            const { nome, valor, tipo } = doc.data();

            transacoes.push({ nome, valor, tipo });

            // Criação dinâmica do item na lista (HTML)
            const li = document.createElement("li");
            li.className = tipo;
            li.textContent = `${nome} - R$ ${valor.toFixed(2)}`;
            list.appendChild(li);
        });

        // Chama a função de cálculo do saldo passando a lista atualizada
        calcularResumo(transacoes);
    });
};

// Event Listeners
form.addEventListener("submit", salvarTransacao);
escutarTransacoes();