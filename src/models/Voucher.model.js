import mongoose from 'mongoose';

const voucherSchema = new mongoose.Schema({
    voucherId: {
        type: String,
        required: true,
        unique: true
    },
    brand: {
        type: String,
        required: true
    },
    value: {
        type: Number,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const Voucher = mongoose.model('Voucher', voucherSchema);

export default Voucher;