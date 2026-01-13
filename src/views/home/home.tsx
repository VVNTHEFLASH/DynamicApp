import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { EnumViews } from '../../../App';

const data = [
    {
        menuTitle: "Form",
    },
    // {
    //     menuTitle: "Table",
    // },
    // {
    //     menuTitle: "Modal",
    // }
]

const home = ({ setCurrentView }: { setCurrentView: (view: typeof EnumViews[keyof typeof EnumViews]) => void }) => {
    const [menu, setMenu] = useState<typeof data>(data);

    const handleViewChange = (menuTitle: string) => {
        if(menuTitle === "Form") {
            setCurrentView(EnumViews.FORM);
        } else if (menuTitle === "Table") {
            setCurrentView(EnumViews.TABLE);
        } else if (menuTitle === "Modal") {
            setCurrentView(EnumViews.MODAL);
        }
        else {
            setCurrentView(EnumViews.HOME);
        }
    }

    const renderItem = ({ item }: { item: { menuTitle: string } }) => {
        return (
            <TouchableOpacity style={styles.menuButton} onPress={() => handleViewChange(item.menuTitle)}>
                <Text style={styles.menuButtonText}>{item.menuTitle}</Text>
            </TouchableOpacity>
        );
    }

    return (
        <View>
            <Text style={styles.title}>Dynamic App</Text>
            <FlatList
                data={menu}
                renderItem={renderItem}
                keyExtractor={(item) => item.menuTitle}
                ListEmptyComponent={() => <Text>No data</Text>}
            />
        </View>
    )
}

export default home

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        margin: 10,
    },
    menuButton: {
        backgroundColor: "#000",
        marginVertical: 5,
        marginHorizontal: 10,
    },
    menuButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#fff",
        padding: 10,
    }
})