import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Button, SectionList, Text, View } from "react-native";

const dispensa = [
  {
    nome: 'Frios e Laticínios',
    data: [
      {
        id: 1,
        nome: 'Iogurte',
        qtd: 0
      },
      {
        id: 2,
        nome: 'Leite',
        qtd: 0
      },
      {
        id: 3,
        nome: 'Queijo',
        qtd: 0
      },
    ]
  },
  {
    nome: 'Limpeza',
    data: [
      {
        id: 4,
        nome: 'Desinfetante',
        qtd: 0
      },
      {
        id: 5,
        nome: 'Detergente',
        qtd: 0
      },
      {
        id: 6,
        nome: 'Sabão em pó',
        qtd: 0
      },
    ]
  }
];

export default function Index() {

  function RenderItem({item}) {
    return(
      <View style={{ flexDirection: 'row', backgroundColor: '#b3d9ff', padding: 15, alignItems: 'center'}}> 
        <Feather name="edit-2" size={20} color="black" />
        <FontAwesome6 name="trash-can" size={20} color="black" style={{ marginHorizontal: 5 }} />
        <Text style={{ flex: 1}}>{item.nome}</Text>
        <Button
          title="-"
        />
        <Text style={{ marginHorizontal: 5 }}>{item.qtd}</Text>
        <Button
          title="+"
        />
      </View>
    );
  }

  function RenderSection({section}) {
    return (
      <View style={{ flexDirection: 'row', backgroundColor: '#4da6ff', padding: 15, alignItems: 'center'}}> 
        <Text style={{ flex: 1, fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>{section.nome}</Text>
        <Button
          title="+"
        />
      </View>
    );
  }

  return (
    <SectionList
      sections={dispensa}
      renderItem={ ({item}) => <RenderItem item={item}/>}
      renderSectionHeader={ ({section}) => <RenderSection section={section} /> }
    />
  );
}
