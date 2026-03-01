export async function findOne({
    model,
    filters = {},
    select = "",
    populate = false,
    populateFields = "",
}) 
{
    let result;

    if (populate) {
        result = await model
        .findOne(filters)
        .select(select)
        .populate(populateFields);
    } else {
        result = await model.findOne(filters).select(select);
    }
    return result;
}

export async function create({ model, inserteddata, Options = {} }) {
  const [result] = await model.create([inserteddata], Options);
  return result;
}

export async function findByid({
    model,
    id,
    select = "",
    populate = false,
    populateFields = "",
}) {
    let result;
    if (populate) {
        result = await model
        .findById(id)
        .select(select)
        .populate(populateFields);
    }
        else {  
        result = await model.findById(id).select(select);
    }
    return result;
}
