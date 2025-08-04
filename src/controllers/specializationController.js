import specializationService from "./../services/specializationService";

let getInfoSpecializationById = async (req, res) => {
    try {
        let specialization = await specializationService.getSpecializationById(req.body.id);
        return res.status(200).json({
            message: 'get info specialization successful',
            specialization: specialization
        })
    } catch (e) {
        return res.status(500).json(e);
    }
};
module.exports = {
    getInfoSpecializationById: getInfoSpecializationById
};
