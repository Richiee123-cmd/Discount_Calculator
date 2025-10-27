import React, { useState } from 'react';
import './Discount.css';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Typography } from '@mui/material';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import { preload } from 'react-dom';


// Create a proper theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#0a0352ff', // visible blue background
      contrastText: '#fff', // text color for primary
    },
  },
});

function Discount() {
    const [amount,setAmount] =useState('');
    const [discount,setDiscount] =useState('');
    const [newPrice,setNewPrice] =useState(0);
    const [amountSaved,setamountSaved] =useState(0);
    const [priceDifference,setPriceDifference] =useState(0);


    const handlecalculate =() => 
    {
        const amt=parseFloat(amount) || 0;
        const dis=parseFloat(discount) || 0;

        const saved=(amt*dis)/100;
        const newp=amt-saved;
        const diff=amt-newp;

        setamountSaved(saved.toFixed(2));
        setPriceDifference(diff.toFixed(2));
        setNewPrice(newp.toFixed(2));   
    };
    const handleReset= () =>
    {
        setAmount('');
        setDiscount('');
        setNewPrice('');
        setPriceDifference('');
        setamountSaved('');
    }
   

  return (
    <ThemeProvider theme={theme}>
      <div className="flex">
        <Box
          sx={{
            width: '80%',
            maxWidth: 1300,
            height: 500,
            mt: 5,
            marginLeft:17,
            borderRadius: 3,
            display: 'flex',
            bgcolor: 'primary.main',
            
          }}
        >
          {/* Left side */}
          <Box
            sx={{
              flex: 1,
              border: '3px solid #fff',
              borderRadius: 2,
              m: 3,
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Typography variant="h3" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.contrastText' }}>
              DISCOUNT
            </Typography>

            <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'primary.contrastText' }}>
              Amount Paid
            </Typography>

            <Typography variant="h5" sx={{ mt: 1, mb: 2, color: 'primary.contrastText' }}>
              New Price
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'yellow' }}>
              ₹ {newPrice}
            </Typography>
            <Typography variant="h5" sx={{ mt: 1, mb: 2, color: 'primary.contrastText' }}>
              Amount Saved
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'yellow' }}>
              ₹ {amountSaved}
            </Typography>
            <Typography variant="h5" sx={{ mt: 1, mb: 2, color: 'primary.contrastText' }}>
              Price Difference
            </Typography>

          
          </Box>

          {/* Right side (empty box or future content) */}
          <Box
            sx={{
              flex: 1,
              border: '3px solid #fff',
              borderRadius: 2,
              m: 3,
              gap:2,
                p: 2,
            }}
            
          >
                      <img src="data:image/jpeg;base64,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" alt="" style={{width:"50%",height:"207px",marginLeft: "135px"}} />
                     {/* Input Boxes */}
            <TextField
              label="Enter Amount"
              variant="filled"
              value={amount}
              onChange={(e) =>setAmount(e.target.value)}
              fullWidth
              InputProps={{ style: { color: 'white' } }}
              InputLabelProps={{ style: { color: 'lightgray' } }}
              sx={{ backgroundColor: '#1a237e', borderRadius: 1,mt:2 }}
            />
            <TextField
              label="Enter Discount(%)"
              variant="filled"
              fullWidth
              value={discount}
              onChange={(e)=>setDiscount(e.target.value)}
              InputProps={{ style: { color: 'white' } }}
              InputLabelProps={{ style: { color: 'lightgray' } }}
              sx={{ backgroundColor: '#1a237e', borderRadius: 1,mt:2, }} />
              <Button variant="contained" sx={{ backgroundColor: '#1a237e', borderRadius: 1,mt:2,ml:16, }} onClick={handlecalculate}>Calculate</Button>
               <Button variant="contained" size="medium" sx={{ backgroundColor: '#1a237e', borderRadius: 1,mt:2,ml:3 }} onClick={handleReset}>
          Reset
        </Button>

            </Box>
        </Box>
      </div>
    </ThemeProvider>
  );
}


export default Discount;
