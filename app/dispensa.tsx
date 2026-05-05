import { IItemDispensa, ISecao, useDispensa } from '@/contextos/ContextoDispensa';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Button, SectionList, Text, View } from "react-native";

export default function Index() {

  const { dispensa, dispatch } = useDispensa();

  function incItem(id: number) {
    dispatch({ type: 'INCREMENTAR_QTD_DISPENSA', payload: { itemId: id } });
  }

  function decItem(id: number) {
    dispatch({ type: 'DECREMENTAR_QTD_DISPENSA', payload: { itemId: id } });    
  }

  function RenderItem({item}: {item: IItemDispensa}) {
    return(
      <View style={{ flexDirection: 'row', backgroundColor: '#b3d9ff', padding: 15, alignItems: 'center'}}> 
        <Feather name="edit-2" size={20} color="black" />
        <FontAwesome6 name="trash-can" size={20} color="black" style={{ marginHorizontal: 5 }} />
        <Text style={{ flex: 1}}>{item.nome}</Text>
        <Button
          title="-"
          onPress={ () => decItem(item.id) }
        />
        <Text style={{ marginHorizontal: 5 }}>{item.qtdDispensa}</Text>
        <Button
          title="+"
          onPress={ () => incItem(item.id) }
        />
      </View>
    );
  }

  function RenderSection({section}: {section: ISecao}) {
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
