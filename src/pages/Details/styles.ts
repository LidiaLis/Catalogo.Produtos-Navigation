
// Importamos StyleSheet para criar os estilos do React Native.
import { StyleSheet } from "react-native";

// Criamos e exportamos um objeto chamado styles.
// Nele ficam todos os estilos utilizados na tela Details.
export const styles = StyleSheet.create({

    // Estilo da View que envolve toda a tela.
    container: {
        flex: 1, // Ocupa todo o espaço disponível.
        backgroundColor: "#FFF4F8", // Fundo rosa clarinho.
        paddingTop: 25, // Espaço na parte superior.
        paddingHorizontal: 20, // Espaço nas laterais.
        paddingBottom: 20, // Espaço na parte inferior.
    },

    // Estilo do título principal.
    titulo: {
        fontSize: 26, // Tamanho da fonte.
        fontWeight: "700", // Deixa o texto em negrito.
        color: "#80445F", // Cor do texto.
        textAlign: "center", // Centraliza o título.
    },

    // Estilo do texto abaixo do título.
    subtitulo: {
        fontSize: 15,
        color: "rgb(133, 90, 109)",
        marginTop: 8, // Espaço acima.
        marginBottom: 25, // Espaço abaixo.
        textAlign: "center",
    },

    // Estilo do cartão branco com os dados do produto.
    cartao: {
        backgroundColor: "#FFFFFF", // Fundo branco.
        borderRadius: 20, // Arredonda os cantos.
        padding: 22, // Espaço interno.

        borderWidth: 1, // Espessura da borda.
        borderColor: "#F5DCE6", // Cor da borda.

        elevation: 3, // Cria sombra no Android.

        // Configurações de sombra.
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    // Organiza o nome e a categoria do produto.
    cabecalho: {
        gap: 12, // Espaço entre os elementos.
        marginBottom: 18,
    },

    // Estilo do nome do produto.
    nome: {
        fontSize: 25, // Fonte maior que a do Card da Home.
        fontWeight: "bold",
        color: "#713D53",
    },

    // Estilo da etiqueta da categoria.
    etiqueta: {
        backgroundColor: "#FCE8F0",
        paddingHorizontal: 14, // Espaço horizontal interno.
        paddingVertical: 7, // Espaço vertical interno.
        borderRadius: 20, // Deixa a etiqueta arredondada.
        alignSelf: "flex-start", // Ocupa somente o espaço necessário.
    },

    // Estilo do texto dentro da etiqueta.
    textoEtiqueta: {
        color: "#A34469",
        fontSize: 13,
        fontWeight: "600",
    },

    // Linha utilizada para separar informações.
    divisor: {
        height: 1, // Espessura da linha.
        backgroundColor: "#F3E3E9",
        marginVertical: 18, // Espaço acima e abaixo.
    },

    // Estilo dos pequenos títulos, como PREÇO e DESCRIÇÃO.
    rotulo: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#A77A8D",
        marginBottom: 8,
    },

    // Estilo do texto da descrição.
    descricao: {
        fontSize: 16,
        color: "#777777",
        lineHeight: 25, // Espaçamento entre as linhas.
    },

    // Organiza preço e quantidade lado a lado.
    informacoes: {
        flexDirection: "row", // Coloca os elementos na horizontal.
        justifyContent: "space-between", // Distribui os espaços.
        gap: 12,
    },

    // Cada bloco ocupa uma parte do espaço disponível.
    blocoInformacao: {
        flex: 1,
    },

    // Estilo do preço.
    preco: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#A34469",
    },

    // Estilo da quantidade.
    quantidade: {
        fontSize: 16,
        fontWeight: "600",
        color: "#713D53",
    },

    // Estilo do código do produto.
    codigo: {
        fontSize: 15,
        color: "#713D53",
    },

});
