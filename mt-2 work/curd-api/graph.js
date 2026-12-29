const express = require('express');
const { buildSchema } = require('graphql');
const { graphqlHTTP } = require('express-graphql');

const app = express();

const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        course: String
    }

    type Query {
        hello: String
        getStudent(id: Int!): Student
    }
`);

const students = [
    { id: 1, name: "Garima", course: "CSE" },
    { id: 2, name: "Kanak", course: "CSE-AIML" },
    { id: 3, name: "Riya", course: "CSE-DS" }
];

const root = {
    hello: () => {
        return "Welcome to GraphQL API";
    },

    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    }
};

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(3000, () => {
    console.log("GraphQL Server is running on port 3000");
});
