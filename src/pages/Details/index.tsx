
// Importamos os componentes que serão utilizados na tela.
import { View, Text } from "react-native";

// Importamos o tipo que permite utilizar os recursos da navegação Stack.
import { NativeStackScreenProps } from "@react-navigation/native-stack";

// Importamos a lista de rotas e seus parâmetros.
import { RootStackParamList } from "@/routes/navigationTypes";

// Importamos nosso botão personalizado.
import { Button } from "@/components/Button";

// Importamos os estilos desta tela.
import { styles } from "./styles";


// Criamos um tipo chamado Props.
// Ele define quais propriedades a tela Details pode receber.
type Props = NativeStackScreenProps<
    RootStackParamList, // Lista de todas as rotas.
    "Details"           // Identifica que estamos na tela Details.
>;


// Criamos e exportamos a tela Details.
// Recebemos navigation e route através das propriedades da navegação.
export function Details({ navigation, route }: Props) {

    // Pegamos o produto que foi enviado pela tela Home.
    // route.params contém os parâmetros enviados durante a navegação.
    const { produto } = route.params;


    // Criamos uma função para voltar à tela anterior.
    function handleGoBack() {

        // Remove a tela atual da pilha e retorna à tela anterior.
        navigation.goBack();

    }


    // Retornamos tudo o que será exibido na tela.
    return (

        // View principal: organiza todos os elementos da tela.
        <View style={styles.container}>

            {/* Título principal da tela. */}
            <Text style={styles.titulo}>
                Detalhes do produto ♡
            </Text>

            {/* Pequeno texto abaixo do título. */}
            <Text style={styles.subtitulo}>
                Confira todas as informações do seu produto.
            </Text>


            {/* Cartão branco que contém as informações do produto. */}
            <View style={styles.cartao}>


                {/* Cabeçalho do cartão: nome e categoria. */}
                <View style={styles.cabecalho}>

                    {/* Mostra o nome do produto recebido da Home. */}
                    <Text style={styles.nome}>
                        {produto.nome}
                    </Text>

                    {/* Etiqueta que destaca a categoria. */}
                    <View style={styles.etiqueta}>

                        {/* Mostra a categoria do produto. */}
                        <Text style={styles.textoEtiqueta}>
                            {produto.categoria}
                        </Text>

                    </View>

                </View>


                {/* Linha que separa visualmente as informações. */}
                <View style={styles.divisor} />


                {/* Identifica a informação apresentada abaixo. */}
                <Text style={styles.rotulo}>
                    DESCRIÇÃO
                </Text>

                {/* Mostra a descrição do produto.
                    Se estiver vazia, apresenta uma mensagem alternativa. */}
                <Text style={styles.description}>
                    {produto.descricao || "Nenhuma descrição informada."}
                </Text>


                {/* Outro divisor para separar os blocos. */}
                <View style={styles.divisor} />


                {/* Agrupa as informações de preço e quantidade. */}
                <View style={styles.informacoes}>


                    {/* Primeiro bloco: preço. */}
                    <View style={styles.blocoInformacao}>

                        <Text style={styles.rotulo}>
                            PREÇO
                        </Text>

                        {/* toLocaleString formata o número como moeda brasileira. */}
                        <Text style={styles.preco}>
                            {produto.preco.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL",
                            })}
                        </Text>

                    </View>


                    {/* Segundo bloco: quantidade. */}
                    <View style={styles.blocoInformacao}>

                        <Text style={styles.rotulo}>
                            QUANTIDADE
                        </Text>

                        {/* Mostra quantas unidades existem no estoque. */}
                        <Text style={styles.quantidade}>
                            {produto.quantidade} unidades
                        </Text>

                    </View>

                </View>


                {/* Separa as informações comerciais do código. */}
                <View style={styles.divisor} />


                {/* Identifica o código do produto. */}
                <Text style={styles.rotulo}>
                    CÓDIGO DO PRODUTO
                </Text>

                {/* Mostra o ID único do produto cadastrado. */}
                <Text style={styles.codigo}>
                    {produto.id}
                </Text>


            </View>


            {/* Botão personalizado que retorna à Home. */}
            <Button
                title="Voltar"
                onPress={handleGoBack}
            />


        </View>

    );

}
