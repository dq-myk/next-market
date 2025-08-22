import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://himyk7463:Snowman-9@cluster0.eqkvjtv.mongodb.net/nextAppDataBase?retryWrites=true&w=majority&appName=Cluster0",
            {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            }
        );
        console.log("Success: Connected to MongoDB");
    } catch (err) {
        console.error("Failure: Unconnected to MongoDB", err);
        throw err;
    }
};

export default connectDB