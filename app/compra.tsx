import { Checkbox } from 'expo-checkbox';
import { useState } from 'react';
import { SectionList, Text, View } from "react-native";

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
    const [isChecked, setChecked] = useState(false);

    return(
      <View style={{ flexDirection: 'row', backgroundColor: '#b3d9ff', padding: 15, alignItems: 'center'}}> 
        <Checkbox style={{ margin: 8 }} value={isChecked} onValueChange={setChecked} />
        <View style={{ backgroundColor: '#4da6ff', marginRight: 5, padding: 10, borderRadius: 30 }}>
          <Text>{item.qtd}</Text>
        </View>
        <Text style={{ flex: 1}}>{item.nome}</Text>
      </View>
    );
  }

  function RenderSection({section}) {
    return (
      <View style={{ flexDirection: 'row', backgroundColor: '#4da6ff', padding: 15, alignItems: 'center'}}> 
        <Text style={{ flex: 1, fontSize: 18, fontWeight: 'bold', textAlign: 'center' }}>{section.nome}</Text>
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
