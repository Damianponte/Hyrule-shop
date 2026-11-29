import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import Button from "../Components/button";
import { useCart } from "../Components/cartComponent";
import productImages from "./productImages";

type Product = {
    image: string;
    id: number;
    name: string;
    price: number;

};
type ProductCardProps = {
    product: Product;

};

export default function ProductCard({ product }: ProductCardProps) {
    const { cart, addToCart } = useCart();
    const { width } = useWindowDimensions();
    const isDesktop = width > 600;
    const itemInCart = cart.find((item) => item.id === product.id);
    const quantity = itemInCart ? itemInCart.quantity : 0;

    return (
        <View style={[styles.card, isDesktop ? styles.desktopCard : styles.mobileCard]}>
            <View style={styles.innerCard}>
                <View style={styles.imageContainer}>
                    <View style={styles.auraExterior} />
                    <View style={styles.auraInterior} />
                    <TouchableOpacity
                        onPress={() => router.push({ pathname: "/id" as any, params: { id: product.id } })}
                        activeOpacity={0.8}
                        style={styles.imageContainer}
                    >
                        <Image
                            source={productImages[product.image]}
                            style={styles.Image}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>

                <Text style={styles.name} numberOfLines={1}>
                    {product.name}
                </Text>

                <View style={styles.priceContainer}>
                    <View style={styles.ornamentLine} />
                    <Text style={styles.price}>
                        {product.price + " €"}
                    </Text>
                    <View style={styles.ornamentLine} />
                </View>
                {quantity === 0 ? (
                    <Button
                        text="Añadir"

                        onPress={() => addToCart(product)}
                    />
                ) : (

                    <TouchableOpacity
                        style={styles.inCartBadge}
                        activeOpacity={0.8}
                        onPress={() => router.push({ pathname: "/id" as any, params: { id: product.id } })}
                    >
                        <Text style={styles.inCartBadgeText}>En el carrito ({quantity})</Text>
                    </TouchableOpacity>

                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({

    card: {
        width: "100%",
        backgroundColor: "#1E293B",
        borderColor: "#38BDF8",
        borderWidth: 1,
        borderRadius: 16,
        padding: 4,
        marginVertical: 8,
        boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.3)",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.75,
        shadowRadius: 12,
        elevation: 10,
    },
    innerCard: {
        flex: 1,
        width: "100%",
        backgroundColor: "#1E293B",
        borderColor: "rgba(226, 232, 240, 0.45)",
        borderWidth: 1,
        borderRadius: 11,
        paddingVertical: 14,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "space-between",
        experimental_backgroundImage: "radial-gradient(circle at 50% 25%, #3B4D6B 0%, #1E293B 55%, #0F172A 100%)",
    },

    imageContainer: {
        width: "100%",
        height: 100,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,

    },

    name: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#F8FAFC",
        padding: 10,
        marginBottom: 4,
    },
    priceContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        width: "85%",
        marginVertical: 10,
        gap: 8,
    },
    ornamentLine: {
        flex: 1,
        height: 1,
        backgroundColor: "rgba(226, 232, 240, 0.35)",
    },
    price: {
        fontSize: 18,
        fontWeight: "800",
        color: "#FBBF24",
        paddingHorizontal: 4,

    },
    desktopCard: {
        width: 330,
    },
    mobileCard: {
        width: "47%",
    },
    Image: {
        width: 85,
        height: 85,
        justifyContent: "center",
        alignItems: "center",


    },

    inCartBadge: {
        width: "100%",
        height: 28,
        backgroundColor: "#0A0F17",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#2DD4BF",
        justifyContent: "center",
        alignItems: "center",
    },
    inCartBadgeText: {
        color: "#2DD4BF",
        fontSize: 12,
        fontWeight: "bold",
    },
    auraExterior: {
        position: "absolute",
        width: 104,
        height: 104,
        borderRadius: 52,
        borderWidth: 1.5,
        borderColor: "rgba(45, 212, 191, 0.22)",
    },
    auraInterior: {
        position: "absolute",
        width: 84,
        height: 84,
        borderRadius: 42,
        borderWidth: 1,
        borderColor: "rgba(125, 211, 252, 0.35)",
        backgroundColor: "rgba(15, 23, 42, 0.65)",
    },
});